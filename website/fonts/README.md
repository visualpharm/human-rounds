# Fonts

`commissioner-*.woff2` is Commissioner (variable, weight 400-600), designed by Kostas Bartsokas
and released under the SIL Open Font License 1.1. Source: https://github.com/kosbarts/Commissioner
(also on Google Fonts). One file per script; the home page picks the right one by `unicode-range`
(see the `@font-face` rules in `fonts.css`, which every page links).

The files are the Latin, Latin Extended and Cyrillic subsets as served by Google Fonts (v24).

`manrope-*.woff2` (variable, weight 400-800, Mikhail Sharanda) and `ibm-plex-mono-*.woff2` (400 and 500,
IBM) are also SIL OFL 1.1, Latin and Latin Extended subsets from Google Fonts (v23), same `@font-face`
block (Latin, Latin Extended and Cyrillic for Manrope). No page calls fonts.googleapis.com or fonts.gstatic.com.
