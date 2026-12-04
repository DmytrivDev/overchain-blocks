import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  RichText,
  InspectorControls,
} from "@wordpress/block-editor";
import { PanelBody, TextControl } from "@wordpress/components";

import SectionSettingsControls from "../../components/SectionSettingsControls";
import ImageField from "../../components/ImageField";

const themeUrl = window.ovchBlocks?.themeUrl || "/wp-content/themes/overchain/";
// The design's own photo and logo, used while none is picked (award.blade.php).
const DEFAULT_IMAGE = `${themeUrl}assets/img/content/best_img_1.jpg`;
const DEFAULT_LOGO = `${themeUrl}assets/img/icons/best_logo_1.svg`;

export default function Edit({ attributes, setAttributes }) {
  const {
    topSpacing,
    title,
    awardLabel,
    awardName,
    text,
    imageId,
    imageUrl,
    logoId,
    logoUrl,
    logoAlt,
  } = attributes;

  const spacing = topSpacing || "pbs2";

  const blockProps = useBlockProps({
    style: {
      padding: 0,
      margin: 0,
    },
  });

  return (
    <>
      <InspectorControls>
        <SectionSettingsControls
          attributes={attributes}
          setAttributes={setAttributes}
          showTopSpacing
        />

        <PanelBody title={__("Photo and logo", "overchain-blocks")} initialOpen={true}>
          <ImageField
            label={__("Photo", "overchain-blocks")}
            imageId={imageId}
            imageUrl={imageUrl}
            onSelect={(media) => setAttributes({ imageId: media.id, imageUrl: media.url })}
            onRemove={() => setAttributes({ imageId: 0, imageUrl: "" })}
          />
          {!imageUrl && (
            <p style={{ marginTop: -8, color: "#757575" }}>
              {__("None picked: the design's trophy photo is shown.", "overchain-blocks")}
            </p>
          )}

          <ImageField
            label={__("Logo (over the photo)", "overchain-blocks")}
            imageId={logoId}
            imageUrl={logoUrl}
            onSelect={(media) =>
              setAttributes({
                logoId: media.id,
                logoUrl: media.url,
                logoAlt: media.alt || logoAlt,
              })
            }
            onRemove={() => setAttributes({ logoId: 0, logoUrl: "" })}
            previewStyle={{
              width: "140px",
              marginBottom: "8px",
              background: "#0b1214",
              padding: "8px",
              borderRadius: "4px",
            }}
          />
          {!logoUrl && (
            <p style={{ marginTop: -8, color: "#757575" }}>
              {__("None picked: the design's FM Awards logo is shown.", "overchain-blocks")}
            </p>
          )}

          <TextControl
            label={__("Logo alt text", "overchain-blocks")}
            value={logoAlt}
            onChange={(value) => setAttributes({ logoAlt: value })}
            __nextHasNoMarginBottom
          />
        </PanelBody>
      </InspectorControls>

      <div {...blockProps}>
        <section className={"none" === spacing ? "best" : `best ${spacing}`}>
          <div className="best__container">
            <div className="best__wrap section-wrap">
              <div className="best__body section-body">
                <div className="best__content">
                  <RichText
                    tagName="h2"
                    className="tl2"
                    placeholder={__("Section title", "overchain-blocks")}
                    value={title}
                    onChange={(value) => setAttributes({ title: value })}
                    allowedFormats={["core/bold", "core/italic", "core/text-color"]}
                  />

                  <div className="best__text">
                    <p className="best__award">
                      <RichText
                        tagName="span"
                        placeholder={__("Award label", "overchain-blocks")}
                        value={awardLabel}
                        onChange={(value) => setAttributes({ awardLabel: value })}
                        allowedFormats={["core/bold", "core/italic"]}
                      />
                      <RichText
                        tagName="span"
                        style={{ color: "#30e4a3" }}
                        placeholder={__("Award name", "overchain-blocks")}
                        value={awardName}
                        onChange={(value) => setAttributes({ awardName: value })}
                        allowedFormats={["core/bold", "core/italic"]}
                      />
                    </p>

                    <div className="txt2">
                      <RichText
                        tagName="p"
                        placeholder={__("Text", "overchain-blocks")}
                        value={text}
                        onChange={(value) => setAttributes({ text: value })}
                        allowedFormats={["core/bold", "core/italic", "core/link"]}
                      />
                    </div>
                  </div>
                </div>

                <div className="best__media">
                  <div className="best__img ibg no-select" aria-hidden="true">
                    <img src={imageUrl || DEFAULT_IMAGE} alt="" />
                  </div>

                  <div className="best__logo">
                    <img src={logoUrl || DEFAULT_LOGO} alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
