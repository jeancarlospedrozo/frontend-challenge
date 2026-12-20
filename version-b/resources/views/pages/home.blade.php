@extends('layouts.app')

@section('content')
    @include('sections.hero')
    @include('sections.trust-strip')
    @include('sections.catalog')
    @include('sections.training')
    @include('sections.resources')
    @include('sections.contact')
@endsection

@push('dialogs')
    @include('partials.quickview')
    @include('partials.cart-drawer')
@endpush
