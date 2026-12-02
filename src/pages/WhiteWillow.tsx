import { WHITE_WILLOW } from '../content.ts'
import { Lottie } from '../Lottie.tsx'
import { GameIntro, RoleAndFacts, Sheet } from '../parts.tsx'

export function WhiteWillow() {
  return (
    <>
      <GameIntro game={WHITE_WILLOW} />
      <Sheet
        name="ww-title"
        alt="White Willow title screen: a herb shop beside a river village, with New Game, Load Game and Settings on a parchment menu"
        width={1800}
        height={1093}
        hero
        caption="Title screen"
      />
      <RoleAndFacts game={WHITE_WILLOW} />

      <section aria-labelledby="launch-h">
        <h2 id="launch-h">Out on the Mac App Store</h2>
        <div className="idea">
          <div>
            <p className="lede">
              White Willow is now available on the Mac App Store. After launch it reached No. 1 in the Role-Playing
              chart and No. 1 in Top Free Apps, ahead of DREDGE and Wuthering Waves.
            </p>
            <Sheet
              name="ww-appstore-page"
              alt="Mac App Store listing for White Willow: Puzzle, age rating 9+, Chart No. 1 in Role-Playing, English, 424.9 MB"
              width={1524}
              height={540}
              tilt={-0.5}
              caption="The App Store listing: No. 1 in Role-Playing"
            />
          </div>
          <Sheet
            name="ww-appstore-chart"
            alt="Mac App Store Top Free Apps chart with White Willow at number 1, DREDGE at 2 and Wuthering Waves at 3"
            width={790}
            height={770}
            tilt={1}
            caption="Top Free Apps, No. 1"
          />
        </div>
      </section>

      <section aria-labelledby="herbs-h">
        <h2 id="herbs-h">From line to colour</h2>
        <p className="lede">Each herb starts as line art, then gets painted. This is the cinnamon bundle.</p>
        <div className="pair">
          <Sheet
            name="ww-cinnamon-line"
            alt="Line drawing of a bundle of cinnamon sticks tied with string"
            width={700}
            height={1179}
            tilt={-1.5}
            caption="Line art"
          />
          <Sheet
            name="ww-cinnamon"
            alt="The same cinnamon bundle painted in warm browns"
            width={700}
            height={1167}
            tilt={1}
            caption="Painted"
          />
        </div>
      </section>

      <section aria-labelledby="more-h">
        <h2 id="more-h">More herbs and the villagers</h2>
        <div className="scatter">
          <Sheet
            name="ww-cayenne"
            alt="Painting of three red cayenne peppers"
            width={900}
            height={850}
            tilt={1.5}
            caption="Cayenne pepper"
          />
          <Sheet
            name="ww-ginger"
            alt="Painting of a ginger root"
            width={600}
            height={560}
            tilt={-2}
            caption="Ginger"
          />
          <Sheet
            name="ww-characters"
            alt="Line drawings of two villagers: a woman in a shawl and apron, and a man in a cap and vest"
            width={1242}
            height={1308}
            className="tall"
            caption="Character line art"
          />
        </div>
        <div className="scatter">
          <Sheet
            name="ww-chamomile"
            alt="Painting of a chamomile flower and bud on a feathery green stem"
            width={1000}
            height={1013}
            tilt={-1}
            caption="Chamomile"
          />
          <Sheet
            name="ww-cloves"
            alt="Painting of four dried cloves"
            width={1200}
            height={800}
            tilt={1.5}
            caption="Cloves"
          />
          <Sheet
            name="ww-elderflower"
            alt="Painting of a cluster of cream elderflowers with green leaves"
            width={1100}
            height={836}
            tilt={-1.5}
            caption="Elderflower"
          />
        </div>
      </section>

      <section aria-labelledby="heroine-h">
        <h2 id="heroine-h">The female character</h2>
        <p className="lede">Three versions of the female character, from tidy shopkeeper to worn after a long day.</p>
        <div className="scatter">
          <Sheet
            name="ww-girl-braid"
            alt="Painted young woman with long brown hair in a side braid, wearing a cream blouse, green laced bodice and rust skirt"
            width={820}
            height={1544}
            tilt={-1}
            caption="Green bodice"
          />
          <Sheet
            name="ww-girl-apron"
            alt="Painted young woman with a half ponytail, hands clasped, wearing an olive dress, orange apron and boots"
            width={700}
            height={1493}
            tilt={1}
            caption="Apron and boots"
          />
          <Sheet
            name="ww-girl-satchel"
            alt="Painted young woman with curly auburn hair, a stained apron over a green skirt, holding a small cloth pouch"
            width={700}
            height={1493}
            tilt={-1.5}
            caption="With a herb pouch"
          />
        </div>
      </section>

      <section aria-labelledby="motion-h">
        <h2 id="motion-h">In motion</h2>
        <div className="idea">
          <p className="lede">
            Some assets move. This is the oven from the shop, animated in Lottie: the pot is stirred and steam rises
            while a potion boils.
          </p>
          <figure className="sheet" style={{ '--tilt': '1deg' } as React.CSSProperties}>
            <Lottie file="ww-boiling" ratio={1} loop label="The stone oven with a pot boiling over the fire, animated" />
            <figcaption>The oven, boiling</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="ingame-h">
        <h2 id="ingame-h">In the game</h2>
        <p className="lede">
          The herbs sit in the drawers on the left. A villager asks for a remedy at the window while the suspicion bar
          fills.
        </p>
        <Sheet
          name="ww-shop"
          alt="White Willow gameplay: herb drawers on the left, a stone oven and grinder in the middle, and a villager at the window saying she needs something to ease her throat"
          width={1314}
          height={738}
          caption="The herb shop counter, day 1"
        />
      </section>
    </>
  )
}
