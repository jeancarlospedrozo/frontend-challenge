import $ from 'jquery';

/**
 * Validazione del form contatti (stesse regole di App\Http\Requests\ContactRequest):
 * - al blur di ogni campo, poi "live" mentre si scrive;
 * - all'invio, tutti i campi; il focus va al primo campo non valido.
 * Se è tutto valido il form viene inviato via AJAX a Laravel (JSON).
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FIELDS = ['name', 'email', 'message'];

export function validateField(field, raw) {
  const value = String(raw).trim();
  switch (field) {
    case 'name':
      if (!value) return 'Il nome è obbligatorio.';
      if (value.length < 2) return 'Il nome deve contenere almeno 2 caratteri.';
      return '';
    case 'email':
      if (!value) return "L'email è obbligatoria.";
      if (!EMAIL_RE.test(value)) return 'Inserisci un indirizzo email valido (es. nome@dominio.it).';
      return '';
    case 'message':
      if (!value) return 'Il messaggio è obbligatorio.';
      if (value.length < 10) return `Il messaggio deve contenere almeno 10 caratteri (ora ${value.length}).`;
      return '';
    default:
      return '';
  }
}

function showError($form, field, message) {
  const $field = $form.find(`[data-field="${field}"]`);
  const $control = $field.find('.field__control');
  const id = $control.attr('id');
  const $hint = $field.find('.field__hint');
  $field.toggleClass('field--invalid', Boolean(message));
  $field.find('.field__error').prop('hidden', !message).find('.field__error-text').text(message);
  $hint.prop('hidden', Boolean(message));
  if (message) {
    $control.attr({ 'aria-invalid': 'true', 'aria-describedby': `${id}-error` });
  } else {
    $control.removeAttr('aria-invalid');
    if ($hint.length) $control.attr('aria-describedby', `${id}-hint`);
    else $control.removeAttr('aria-describedby');
  }
}

export function initContact() {
  const $form = $('.js-contact-form');
  if (!$form.length) return;
  const $success = $('.js-contact-success');
  const $submit = $form.find('.js-contact-submit');
  const $alert = $form.find('.js-contact-alert');
  const touched = {};
  const value = (field) => $form.find(`[name="${field}"]`).val();

  // Errori arrivati dal server (POST senza JS): il campo è già "toccato".
  FIELDS.forEach((f) => {
    touched[f] = $form.find(`[data-field="${f}"]`).hasClass('field--invalid');
  });

  $form
    .on('blur', '.field__control', function onBlur() {
      touched[this.name] = true;
      showError($form, this.name, validateField(this.name, this.value));
    })
    .on('input', '.field__control', function onInput() {
      if (touched[this.name]) showError($form, this.name, validateField(this.name, this.value));
    })
    .on('submit', (e) => {
      e.preventDefault();
      $alert.prop('hidden', true);
      const errors = {};
      FIELDS.forEach((f) => {
        touched[f] = true;
        errors[f] = validateField(f, value(f));
        showError($form, f, errors[f]);
      });
      const firstInvalid = FIELDS.find((f) => errors[f]);
      if (firstInvalid) {
        $form.find(`[name="${firstInvalid}"]`).trigger('focus');
        return;
      }

      $submit.prop('disabled', true).attr('aria-busy', 'true').text('Invio in corso…');

      $.ajax({
        url: $form.attr('action'),
        method: 'POST',
        data: $form.serialize(),
        dataType: 'json',
        headers: { 'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'), Accept: 'application/json' },
      })
        .done((res) => {
          $('.js-contact-success-name').text(res && res.name ? `, ${res.name}` : '');
          $form.prop('hidden', true).find('.field__control').val('');
          FIELDS.forEach((f) => {
            touched[f] = false;
            showError($form, f, '');
          });
          $success.prop('hidden', false).addClass('u-fade-up').trigger('focus');
        })
        .fail((xhr) => {
          const serverErrors = xhr.status === 422 && xhr.responseJSON ? xhr.responseJSON.errors : null;
          if (serverErrors) {
            FIELDS.forEach((f) => showError($form, f, serverErrors[f] ? serverErrors[f][0] : ''));
            const first = FIELDS.find((f) => serverErrors[f]);
            if (first) $form.find(`[name="${first}"]`).trigger('focus');
          } else {
            const msg = xhr.status === 419
              ? 'La sessione è scaduta. Ricarica la pagina e riprova.'
              : 'Non è stato possibile inviare il messaggio. Riprova tra qualche istante.';
            $alert.text(msg).prop('hidden', false);
          }
        })
        .always(() => {
          $submit.prop('disabled', false).removeAttr('aria-busy').text('Invia messaggio');
        });
    });

  $('.js-contact-again').on('click', () => {
    $success.prop('hidden', true);
    $form.prop('hidden', false);
    $form.find('[name="name"]').trigger('focus');
  });

  // Dopo un invio senza JS (redirect con flash), porta il focus sul messaggio di successo.
  if (!$success.prop('hidden')) $success.trigger('focus');
}
