# How this plugin works

A single CSS rule, injected once when the plugin activates:

```css
.ig5-badge-wrap {
  display: none !important;
}
```

The selector targets the wrapper element that the Infinite Gen 5 plugin renders for its composer badge. Because the rule uses `display: none`, the element's box is removed from layout: the row it occupied collapses, and any UI that measures that row no longer sees it.

## Why `display: none` and not something gentler

`visibility: hidden` and `opacity: 0` both keep the element's box in the layout. Anything that measures the composer area — a companion widget deciding whether the input is "crowded", for example — would still measure a full-size box and would keep reacting to it. Removing the box is the only variant that both hides the badge and frees the space.

## What gets injected

One `<style>` element, appended to `document.head`, tagged with `data-plugin="dsh-ig5-badge-hider"` so it is identifiable in DevTools. It is removed on dispose, so disabling the plugin restores the previous appearance without a reload of anything else.

Nothing else is touched: no slots are registered, no other plugin's settings are read or written, no host-side logic runs (the server half exports an empty `apply()`).

## The shared composer slot

The area above the input box is a shared slot in the DSH UI. Multiple plugins may register entries there, and the Infinite Gen 5 badge is one of them, registered permanently and unconditionally.

Two consequences worth understanding:

1. **This plugin hides exactly one of those entries.** Any other plugin that puts content in the same slot keeps rendering. If the row still looks occupied after installing, something else is in it.
2. **A companion plugin that reacts to occupancy may still react.** Such a plugin typically asks "is there any visible, non-zero-size element in this slot?" Removing one entry answers that question only for that entry. If other entries exist, or appear later, the reaction continues — correctly, from that plugin's point of view.

## Selector fragility

Matching by class name is the weakest part of this approach. If a future release of the upstream plugin renames the wrapper class, the rule silently stops matching: no error, no warning, the badge simply comes back. There is no runtime detection, because detecting it reliably would mean observing the DOM continuously — a much larger and more intrusive footprint than the problem justifies.

The class name is matched globally, not scoped to the composer area. Any other element anywhere in the document that uses `.ig5-badge-wrap` would be hidden as well. That is unlikely in practice, because the name is specific to this badge, but it is the reason there is no broader selector here: a rule such as `[data-slot="conversation.input.dock"] > div { display: none }` would hit every plugin's entry in that slot, which would be a real conflict rather than a theoretical one.

If the badge reappears after an upstream upgrade, inspect the badge element in DevTools and update the selector in `client.js`.

## What this plugin deliberately does not do

- It does not patch or proxy the upstream plugin.
- It does not remove the badge element from the DOM.
- It does not offer a toggle, because the plugin manager's enable/disable switch already is one.
- It does not hide anything else, including other plugins' entries in the same slot.

## Compatibility

The plugin uses only stable, widely available browser APIs (`document.createElement`, `Element.dataset`, `Element.remove`) and the standard DSH client plugin entry contract. It declares no peer dependencies and requires no particular DSH release beyond one that supports client bundles with `platform: "web"`.

## License

[MIT](../LICENSE)
