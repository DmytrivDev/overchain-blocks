@php
	$title      = $attributes['title'] ?? '';
	$awardLabel = $attributes['awardLabel'] ?? '';
	$awardName  = $attributes['awardName'] ?? '';
	$text       = $attributes['text'] ?? '';

	// Empty = the design's `pbs2`; `none` drops it.
	$topSpacing   = ( $attributes['topSpacing'] ?? '' ) ?: 'pbs2';
	$sectionClass = 'best' . ( 'none' === $topSpacing ? '' : ' ' . $topSpacing );

	// Photo and logo are the editor's picks only; whichever is missing is not printed.
	$imageUrl = $attributes['imageUrl'] ?? '';
	$logoUrl  = $attributes['logoUrl'] ?? '';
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

				@if ( ! empty( $imageUrl ) || ! empty( $logoUrl ) )
					<div class="best__media">
						@if ( ! empty( $imageUrl ) )
							<div class="best__img ibg no-select" aria-hidden="true">
								<img src="{{ esc_url( $imageUrl ) }}" alt="" loading="lazy" decoding="async" />
							</div>
						@endif

						@if ( ! empty( $logoUrl ) )
							<div class="best__logo">
								<img src="{{ esc_url( $logoUrl ) }}" alt="{{ esc_attr( $logoAlt ) }}" loading="lazy" decoding="async" />
							</div>
						@endif
					</div>
				@endif
			</div>
		</div>
	</div>
</section>
