import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  RichText,
  InspectorControls,
  MediaUpload,
  MediaUploadCheck,
} from "@wordpress/block-editor";
import { PanelBody, TextControl, Button } from "@wordpress/components";

import SectionSettingsControls from "../../components/SectionSettingsControls";
import ImageField from "../../components/ImageField";

// Canvas stand-in for an empty photo / logo: a dashed box with its own picker, so
// the image can be chosen here as well as in the sidebar.
function MediaSlot({ label, id, onSelect, className }) {
  return (
    <MediaUploadCheck>
      <MediaUpload
        onSelect={onSelect}
        allowedTypes={["image"]}
        value={id}
        render={({ open }) => (
          <div className={`award__placeholder ${className || ""}`}>
            <Button variant="secondary" onClick={open}>
              {label}
            </Button>
          </div>
        )}
      />
    </MediaUploadCheck>
  );
}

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
                    placeholder={__("Type the title here…", "overchain-blocks")}
                    value={title}
                    onChange={(value) => setAttributes({ title: value })}
                    allowedFormats={["core/bold", "core/italic", "core/text-color"]}
                  />

                  <div className="best__text">
                    <p className="best__award">
                      <RichText
                        tagName="span"
                        placeholder={__("Award label (e.g. We’re Award Winners!)", "overchain-blocks")}
                        value={awardLabel}
                        onChange={(value) => setAttributes({ awardLabel: value })}
                        allowedFormats={["core/bold", "core/italic"]}
                      />
                      <RichText
                        tagName="span"
                        style={{ color: "#30e4a3" }}
                        placeholder={__("Award name (green)", "overchain-blocks")}
                        value={awardName}
                        onChange={(value) => setAttributes({ awardName: value })}
                        allowedFormats={["core/bold", "core/italic"]}
                      />
                    </p>

                    <div className="txt2">
                      <RichText
                        tagName="p"
                        placeholder={__("Type the description here…", "overchain-blocks")}
                        value={text}
                        onChange={(value) => setAttributes({ text: value })}
                        allowedFormats={["core/bold", "core/italic", "core/link"]}
                      />
                    </div>
                  </div>
                </div>

                <div className="best__media">
                  {imageUrl ? (
                    <div className="best__img ibg no-select" aria-hidden="true">
                      {/* key: a new pick mounts a fresh <img>, never a stale one. */}
                      <img key={imageUrl} src={imageUrl} alt="" />
                    </div>
                  ) : (
                    <MediaSlot
                      label={__("Select photo", "overchain-blocks")}
                      id={imageId}
                      onSelect={(media) =>
                        setAttributes({ imageId: media.id, imageUrl: media.url })
                      }
                    />
                  )}

                  <div className="best__logo">
                    {logoUrl ? (
                      <img key={logoUrl} src={logoUrl} alt="" />
                    ) : (
                      <MediaSlot
                        label={__("Select logo", "overchain-blocks")}
                        id={logoId}
                        className="is-logo"
                        onSelect={(media) =>
                          setAttributes({
                            logoId: media.id,
                            logoUrl: media.url,
                            logoAlt: media.alt || logoAlt,
                          })
                        }
                      />
                    )}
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
