import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  RichText,
  InspectorControls,
} from "@wordpress/block-editor";
import { PanelBody, ToggleControl } from "@wordpress/components";
import { useSelect } from "@wordpress/data";

import SectionSettingsControls from "../../components/SectionSettingsControls";

const themeUrl = window.ovchBlocks?.themeUrl || "/wp-content/themes/overchain/";
// Appearance → Footer (theme), passed in by overchain_blocks_localize_editor().
const socials = window.ovchBlocks?.socials || [];

// Labels and values are plain text: the values are also what gets copied.
const PlainText = (props) => (
  <RichText allowedFormats={[]} disableLineBreaks {...props} />
);

export default function Edit({ attributes, setAttributes, clientId }) {
  const {
    title,
    emailLabel,
    email,
    addressLabel,
    address,
    socialsLabel,
    showSocials,
  } = attributes;

  // H1 when the block opens the page, like the front (overchain_blocks_title_tag()).
  const isFirst = useSelect(
    (select) => {
      const { getBlockRootClientId, getBlockIndex } = select("core/block-editor");
      return !getBlockRootClientId(clientId) && getBlockIndex(clientId) === 0;
    },
    [clientId],
  );

  const blockProps = useBlockProps({
    style: {
      padding: 0,
      margin: 0,
    },
  });

  const items = [
    ["emailLabel", emailLabel, "email", email, __("Email", "overchain-blocks")],
    ["addressLabel", addressLabel, "address", address, __("Address", "overchain-blocks")],
  ];

  return (
    <>
      <InspectorControls>
        <SectionSettingsControls
          attributes={attributes}
          setAttributes={setAttributes}
          showNoPaddingTop={false}
        />

        <PanelBody title={__("Social links", "overchain-blocks")} initialOpen={true}>
          <ToggleControl
            label={__("Show social links", "overchain-blocks")}
            help={__(
              "The links, names and icons are the site's own, set in Appearance → Footer.",
              "overchain-blocks",
            )}
            checked={!!showSocials}
            onChange={(value) => setAttributes({ showSocials: value })}
            __nextHasNoMarginBottom
          />
        </PanelBody>
      </InspectorControls>

      <div {...blockProps}>
        <section className="contacts">
          <div className="contacts__container">
            <div className="contacts__wrap section-wrap">
              <div className="contacts__bg no-select" aria-hidden="true">
                <img src={`${themeUrl}assets/img/decor/contacts_bg_1.jpg`} alt="" />
              </div>

              <div className="contacts__body section-body pbs1">
                <div className="contacts__heading">
                  <RichText
                    tagName={isFirst ? "h1" : "h2"}
                    className="contacts__title tl1"
                    placeholder={__("Section title", "overchain-blocks")}
                    value={title}
                    onChange={(value) => setAttributes({ title: value })}
                    allowedFormats={["core/bold", "core/italic", "core/text-color"]}
                  />
                </div>

                <div className="contacts__info">
                  {items.map(([labelKey, label, valueKey, value, hint]) => (
                    <div className="contacts__item" key={valueKey}>
                      <PlainText
                        tagName="p"
                        className="contacts__label"
                        placeholder={__("Label", "overchain-blocks")}
                        value={label}
                        onChange={(next) => setAttributes({ [labelKey]: next })}
                      />
                      <div className="copy-box">
                        <PlainText
                          tagName="div"
                          className="copy-btn copy-elem"
                          placeholder={`${hint} — ${__("empty hides this row", "overchain-blocks")}`}
                          value={value}
                          onChange={(next) => setAttributes({ [valueKey]: next })}
                        />
                      </div>
                    </div>
                  ))}

                  {showSocials && (
                    <div className="contacts__item">
                      <PlainText
                        tagName="p"
                        className="contacts__label"
                        placeholder={__("Label", "overchain-blocks")}
                        value={socialsLabel}
                        onChange={(next) => setAttributes({ socialsLabel: next })}
                      />
                      {socials.length ? (
                        <ul className="contacts__soc">
                          {socials.map((social, index) => (
                            <li key={index}>
                              <a href={social.url} onClick={(event) => event.preventDefault()}>
                                {social.icon && <img src={social.icon} alt="" />}
                                <span>{social.name}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="contacts__label">
                          {__(
                            "No social links yet — add them in Appearance → Footer.",
                            "overchain-blocks",
                          )}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
