@php
	$title      = $attributes['title'] ?? '';
	$awardLabel = $attributes['awardLabel'] ?? '';
	$awardName  = $attributes['awardName'] ?? '';
	$text       = $attributes['text'] ?? '';

	// Empty = the design's `pbs2`; `none` drops it.
	$topSpacing   = ( $attributes['topSpacing'] ?? '' ) ?: 'pbs2';
	$sectionClass = 'best' . ( 'none' === $topSpacing ? '' : ' ' . $topSpacing );

	// Photo and logo: the editor's picks, else the design's own (shipped in the theme).
	$assets   = get_template_directory_uri() . '/assets/img/';
	$imageUrl = ( $attributes['imageUrl'] ?? '' ) ?: $assets . 'content/best_img_1.jpg';
	$logoUrl  = ( $attributes['logoUrl'] ?? '' ) ?: $assets . 'icons/best_logo_1.svg';
	$logoAlt  = $attributes['logoAlt'] ?? '';
@endphp

<section class="{{ esc_attr( $sectionClass ) }}">
	<div class="best__container">
		<div class="best__wrap section-wrap">
			<div class="best__body section-body{{ overchain_blocks_fade_class( $attributes ) }}">
				<div class="best__content">
					@if ( ! empty( $title ) )
						<h2 class="tl2">{!! wp_kses_post( $title ) !!}</h2>
					@endif

					@if ( ! empty( $awardLabel ) || ! empty( $awardName ) || ! empty( $text ) )
						<div class="best__text">
							@if ( ! empty( $awardLabel ) || ! empty( $awardName ) )
								<p class="best__award">
									@if ( ! empty( $awardLabel ) )
										<span>{!! wp_kses_post( $awardLabel ) !!}</span>
									@endif
									@if ( ! empty( $awardName ) )
										{{-- The design's green, fixed. --}}
										<span style="color: #30e4a3">{!! wp_kses_post( $awardName ) !!}</span>
									@endif
								</p>
							@endif

							@if ( ! empty( $text ) )
								<div class="txt2">
									<p>{!! wp_kses_post( $text ) !!}</p>
								</div>
							@endif
						</div>
					@endif
				</div>

				<div class="best__media">
					<div class="best__img ibg no-select" aria-hidden="true">
						<img src="{{ esc_url( $imageUrl ) }}" alt="" loading="lazy" decoding="async" />
					</div>

					<div class="best__logo">
						<img src="{{ esc_url( $logoUrl ) }}" alt="{{ esc_attr( $logoAlt ) }}" loading="lazy" decoding="async" />
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
