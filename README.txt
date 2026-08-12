100 MONTHS OF LOVE — COMPLETE REGULAR JAVASCRIPT VERSION

This is the complete project. It does NOT use ES modules.

HOW TO USE:
1. Extract this folder.
2. Put 150 photos into the photos folder.
3. Name them exactly:
   1.jpg, 2.jpg, 3.jpg ... 513.jpg
4. Put your background song in music/ and name it:
   oursong.mp3
5. Double-click index.html.
6. Open it with Google Chrome.

FEATURES:
- Loading screen with rotating heart
- Floating heart emojis
- Golden/yellow theme
- Our Beautiful Journey Together
- Slow 1–100 month counter
- Rapid independent 150-photo slideshow
- Favorite photo is Photo 11
- Magical sparkles
- Fireworks
- Confetti
- Ending message
- Typewriter love letter
- Music button
- Replay button
- Phone-responsive layout

IMPORTANT:
The browser may block autoplay audio until you interact with the page. Tap/click the page or the music button to start the song.

The photos are intentionally much faster than the 1–100 counter.

REVISION:
The final anniversary overlay now appears first and remains visible for several seconds.
It is then hidden before the letter appears, so the letter is never covered by the
"Happy 100 Months of Love" screen. The letter also has a higher z-index as a safeguard.

NO-SCROLL DESIGN REVISION:
The main anniversary card is now fixed to the viewport and uses responsive sizing.
The main page has overflow hidden, so no vertical or horizontal scrollbar is shown.
On phones, the card and typography scale to fit the available screen height.

SLIDESHOW TRANSITION FIX:
When the counter reaches 100, the 150-photo slideshow is immediately stopped.
Photo 11 is then locked as the final favorite image. No photo transition can
interrupt the fireworks, final anniversary message, or typewriter letter.

PHOTO COUNT REVISION:
The project is now configured for 150 photos.
Name the files 1.jpg through 150.jpg and place them in the photos folder.
Photo 11 remains the favorite final photo.

PHOTO PACING REVISION:
The project now uses 150 photos.
The slideshow starts slowly at about 500 ms per photo and progressively accelerates
to about 90 ms per photo near the final photos. The month counter remains slower.
When the month counter reaches 100, the photo slideshow is stopped immediately and
Photo 11 is locked as the final favorite image before the magical ending and letter.

SMOOTH SLIDESHOW REVISION:
The 150-photo montage now uses two image layers with crossfading. A new image is
loaded on the hidden layer, then it fades in while the previous image fades out.
A very subtle zoom is used at the slower/middle portion, while the fast portion
relies primarily on the crossfade. This prevents abrupt image jumping.

LOADING SCREEN FIX:
Fixed missing DOM references for the particle/canvas elements and music element.
The startup sequence is also defensive so optional visual effects cannot prevent
the main page from opening. The smooth crossfade, 150-photo slow-to-fast pacing,
Photo 11 final image, no-scroll layout, and ending/letter sequence are retained.
