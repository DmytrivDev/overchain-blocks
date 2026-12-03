import { __ } from "@wordpress/i18n";
import {
  useBlockProps,
  RichText,
  InspectorControls,
} from "@wordpress/block-editor";
import {
  PanelBody,
  ToggleControl,
  TextControl,
  Button,
  Flex,
} from "@wordpress/components";
import { useSelect } from "@wordpress/data";
import { useEffect } from "@wordpress/element";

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
    items,
    emailLabel,
    email,
    addressLabel,
    address,
    socialsLabel,
    showSocials,
  } = attributes;

  // A block saved before the contact list existed (1.2.7) has no `items`: move its
  // two fixed rows into the list once, so editing starts from what the page shows.
  useEffect(() => {
    if (!Array.isArray(items)) {
      setAttributes({
        items: [
          { label: emailLabel || "", value: email || "" },
          { label: addressLabel || "", value: address || "" },
        ],
      });
    }
  }, []);

  const list = Array.isArray(items) ? items : [];
  const setList = (next) => setAttributes({ items: next });
  const updateItem = (index, key, value) =>
    setList(list.map((item, i) => (i === index ? { ...item, [key]: value } : item)));
  const moveItem = (index, delta) => {
    const next = [...list];
    const [moved] = next.splice(index, 1);
    next.splice(index + delta, 0, moved);
    setList(next);
  };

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

  return (
    <>
      <InspectorControls>
        <SectionSettingsControls
          attributes={attributes}
          setAttributes={setAttributes}
          showNoPaddingTop={false}
        />

        <PanelBody title={__("Contacts", "overchain-blocks")} initialOpen={true}>
          {list.map((item, index) => (
            <div
              key={index}
              style={{
                padding: "12px 0",
                borderBottom: "1px solid #e0e0e0",
              }}
            >
              <TextControl
                label={__("Label", "overchain-blocks")}
                placeholder={__("Email Our Team", "overchain-blocks")}
                value={item.label || ""}
                onChange={(value) => updateItem(index, "label", value)}
                __nextHasNoMarginBottom
              />
              <div style={{ height: 8 }} />
              <TextControl
                label={__("Contact (copied on click)", "overchain-blocks")}
                placeholder="hello@overchain.io"
                value={item.value || ""}
                onChange={(value) => updateItem(index, "value", value)}
                __nextHasNoMarginBottom
              />
              <Flex justify="flex-start" gap={1} style={{ marginTop: 8 }}>
                <Button
                  size="small"
                  variant="secondary"
                  icon="arrow-up-alt2"
                  label={__("Move up", "overchain-blocks")}
                  disabled={index === 0}
                  onClick={() => moveItem(index, -1)}
                />
                <Button
                  size="small"
                  variant="secondary"
                  icon="arrow-down-alt2"
                  label={__("Move down", "overchain-blocks")}
                  disabled={index === list.length - 1}
                  onClick={() => moveItem(index, 1)}
                />
                <Button
                  size="small"
                  variant="tertiary"
                  isDestructive
                  onClick={() => setList(list.filter((_, i) => i !== index))}
                >
                  {__("Remove", "overchain-blocks")}
                </Button>
              </Flex>
            </div>
          ))}
          <Button
            variant="primary"
            style={{ marginTop: 12 }}
            onClick={() => setList([...list, { label: "", value: "" }])}
          >
            {__("+ Add contact", "overchain-blocks")}
          </Button>
        </PanelBody>

        <PanelBody title={__("Social links", "overchain-blocks")} initialOpen={false}>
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
                  {list.map((item, index) => (
                    <div className="contacts__item" key={index}>
                      <PlainText
                        tagName="p"
                        className="contacts__label"
                        placeholder={__("Label", "overchain-blocks")}
                        value={item.label || ""}
                        onChange={(next) => updateItem(index, "label", next)}
                      />
                      <div className="copy-box">
                        <PlainText
                          tagName="div"
                          className="copy-btn copy-elem"
                          placeholder={__("Contact — empty hides this row", "overchain-blocks")}
                          value={item.value || ""}
                          onChange={(next) => updateItem(index, "value", next)}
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
