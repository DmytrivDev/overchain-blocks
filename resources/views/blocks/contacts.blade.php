@php
	$title = $attributes['title'] ?? '';
	// H1 when the block opens the page (Contacts), the usual H2 anywhere else — same
	// `tl1` look either way.
	$titleTag = overchain_blocks_title_tag( $attributes );

	// Plain text only: the values are also what the visitor's clipboard receives.
	$plain = function ( $key ) use ( $attributes ) {
		return trim( wp_strip_all_tags( (string) ( $attributes[ $key ] ?? '' ) ) );
	};

	$items = array();
	foreach ( array( 'email' => 'emailLabel', 'address' => 'addressLabel' ) as $valueKey => $labelKey ) {
		if ( '' !== $plain( $valueKey ) ) {
			$items[] = array(
				'label' => $plain( $labelKey ),
				'value' => $plain( $valueKey ),
				'aria'  => 'email' === $valueKey
					? ( function_exists( 'pll__' ) ? pll__( 'Copy email:' ) : __( 'Copy email:', 'overchain-blocks' ) )
					: ( function_exists( 'pll__' ) ? pll__( 'Copy address:' ) : __( 'Copy address:', 'overchain-blocks' ) ),
			);
		}
	}

	// The site's social links, kept in one place: Appearance → Footer (theme).
	$socials = array();
	if ( ! empty( $attributes['showSocials'] ) && class_exists( 'Overchain_Footer_Settings' ) ) {
		foreach ( Overchain_Footer_Settings::get_socials() as $social ) {
			if ( empty( $social['url'] ) ) {
				continue;
			}

			$socials[] = array(
				'url'  => $social['url'],
				'name' => $social['name'] ?? '',
				'icon' => ! empty( $social['icon_id'] ) ? wp_get_attachment_image_url( $social['icon_id'], 'thumbnail' ) : '',
			);
		}
	}

	$socialsLabel = $plain( 'socialsLabel' );
@endphp

<section class="contacts">
	<div class="contacts__container">
		<div class="contacts__wrap section-wrap">
			{{-- Fixed design artwork, shipped in the theme. --}}
			<div class="contacts__bg no-select" aria-hidden="true">
				<img src="{{ esc_url( get_template_directory_uri() . '/assets/img/decor/contacts_bg_1.jpg' ) }}" alt="" />
			</div>

			<div class="contacts__body section-body pbs1{{ overchain_blocks_fade_class( $attributes ) }}">
				@if ( ! empty( $title ) )
					<div class="contacts__heading">
						<{{ $titleTag }} class="contacts__title tl1">{!! wp_kses_post( $title ) !!}</{{ $titleTag }}>
					</div>
				@endif

				@if ( $items || $socials )
					<address class="contacts__info">
						@foreach ( $items as $item )
							<div class="contacts__item">
								@if ( '' !== $item['label'] )
									<p class="contacts__label">{{ esc_html( $item['label'] ) }}</p>
								@endif
								{{-- Click-to-copy: js/main.js reads data-clipboard off .copy-box. --}}
								<div class="copy-box" data-clipboard="{{ esc_attr( $item['value'] ) }}">
									<button type="button" class="copy-btn copy-elem"
										aria-label="{{ esc_attr( $item['aria'] . ' ' . $item['value'] ) }}">
										{{ esc_html( $item['value'] ) }}
									</button>
								</div>
							</div>
						@endforeach

						@if ( $socials )
							<div class="contacts__item">
								@if ( '' !== $socialsLabel )
									<p class="contacts__label">{{ esc_html( $socialsLabel ) }}</p>
								@endif
								<ul class="contacts__soc">
									@foreach ( $socials as $social )
										<li>
											<a href="{{ esc_url( $social['url'] ) }}" target="_blank" rel="noopener noreferrer">
												@if ( $social['icon'] )
													<img src="{{ esc_url( $social['icon'] ) }}" alt="" />
												@endif
												<span>{{ esc_html( $social['name'] ) }}</span>
											</a>
										</li>
									@endforeach
								</ul>
							</div>
						@endif
					</address>
				@endif
			</div>
		</div>
	</div>
</section>
