export default function Page() {
  return (
    <main>
      {/* ---------------- hero ---------------- */}
      <header className="hero">
        <div className="hero-fog" />
        <div className="hero-glow" />
        <div className="wrap hero-inner">
          <p className="hero-park">Epic Universe &middot; Dark Universe</p>
          <h1 className="wordmark">The Hermit&rsquo;s Cabin</h1>
          <p className="hero-sub">A place of quiet rest among the monsters</p>
          <p className="hero-thesis">
            Guests already solve the problem of exhaustion by leaving the park.
            This is a themed room that lets them solve it without walking out
            the gate.
          </p>
        </div>
      </header>

      {/* ---------------- the problem ---------------- */}
      <section className="band band-cold">
        <div className="wrap">
          <p className="eyebrow">The problem</p>
          <h2>People leave to rest</h2>
          <p className="lede">
            Ask any frontline team what tired guests say in the middle of the
            afternoon and you will hear the same sentence: we need to get out of
            here for a while. They go back to the hotel. Some of them do not
            come back that day.
          </p>
          <p>
            Every one of those departures costs an afternoon of spending and a
            share of the evening&rsquo;s attendance. The park is not short of
            things to do &mdash; it is short of somewhere to stop doing them.
            Shade and benches help, but they sit in the same heat, the same
            noise, and the same crowd the guest is trying to escape.
          </p>
          <p>
            <strong>
              The Hermit&rsquo;s Cabin is an indoor, air-conditioned, fully
              themed room whose only purpose is thirty minutes of quiet.
            </strong>{" "}
            No show. No queue line. No merchandise. One in each land, beginning
            with Dark Universe.
          </p>
        </div>
      </section>

      {/* ---------------- at a glance ---------------- */}
      <section className="band band-cool">
        <div className="wrap">
          <p className="eyebrow">At a glance</p>
          <h2>The room, in numbers</h2>

          <div className="spec">
            <div className="spec-row">
              <div className="spec-key">Capacity</div>
              <p className="spec-val">
                30&ndash;50 guests seated
                <em>lounge scale, clustered for mixed group sizes</em>
              </p>
            </div>
            <div className="spec-row">
              <div className="spec-key">Dwell</div>
              <p className="spec-val">
                20&ndash;30 minutes
                <em>~96 guests per hour at full turnover</em>
              </p>
            </div>
            <div className="spec-row">
              <div className="spec-key">Access</div>
              <p className="spec-val">
                Return time, issued in-app
                <em>
                  batched arrivals; tier follows each land&rsquo;s crowd load
                </em>
              </p>
            </div>
            <div className="spec-row">
              <div className="spec-key">Amenity</div>
              <p className="spec-val">
                Lounge seating, fast-charge power at every table, simple
                refreshments
                <em>
                  high-wattage charging only, so the phone is not the clock
                </em>
              </p>
            </div>
            <div className="spec-row">
              <div className="spec-key">Staffing</div>
              <p className="spec-val">
                Custodial, guest relations, refreshment attendant
                <em>
                  all in Darkmoor costume; the largest recurring cost line
                </em>
              </p>
            </div>
            <div className="spec-row">
              <div className="spec-key">Program</div>
              <p className="spec-val">
                Five rooms, one per land
                <em>Dark Universe proposed as the pilot</em>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- concept art ---------------- */}
      <section className="band band-dark">
        <div className="wrap">
          <p className="eyebrow">Concept art</p>
          <h2>What it looks like</h2>
          <p>
            A sexton&rsquo;s stone lodge at the edge of the Darkmoor churchyard.
            Thick masonry and partial below-grade construction do real work
            against Florida heat &mdash; the theme and the function agree with
            each other.
          </p>
          <div className="plate">
            <img
              src="/concept-portfolio.png"
              alt="Concept art portfolio board showing the lychgate approach, lodge exterior, hearth room interior, and window bay of The Hermit's Cabin"
              width={1200}
              height={886}
            />
          </div>
          <p className="caption">Concept art. Not for external distribution.</p>
        </div>
      </section>

      {/* ---------------- the walk ---------------- */}
      <section className="band band-warming">
        <div className="wrap">
          <p className="eyebrow">The setting</p>
          <h2>The walk in</h2>
          <p className="lede">
            Sound falls off over distance, not through a doorway. The transition
            from park noise to quiet is staged across a walk, so that by the
            time a guest reaches a chair, they have already arrived.
          </p>

          <div className="walk">
            <div className="step">
              <span className="step-num">01 &middot; Lychgate</span>
              <h3>The gate that exists for pausing</h3>
              <p>
                A roofed timber gateway with a stone bench beneath it, at the
                edge of the churchyard. A lychgate is where a body traditionally
                rested before burial &mdash; a threshold structure literally
                named for stopping. The entrance was already in the vernacular.
              </p>
            </div>
            <div className="step">
              <span className="step-num">02 &middot; The path</span>
              <h3>Fifteen seconds through the graves</h3>
              <p>
                A curving flagstone path between leaning headstones, ground fog
                to knee height, narrowing and darkening. The tombstone verses
                set expectations here, before anyone reaches the door.
              </p>
            </div>
            <div className="step">
              <span className="step-num">03 &middot; The door</span>
              <h3>The only warm light in a cold scene</h3>
              <p>
                Rough grey masonry, a steep slate roof, an arched oak door
                standing open with firelight spilling onto wet stone. The
                contrast is the invitation.
              </p>
            </div>
            <div className="step">
              <span className="step-num">04 &middot; The hearth room</span>
              <h3>Where the guest actually sits</h3>
              <p>
                A banked fire, worn armchairs and lounge seating in loose
                clusters, low tables with charging built in, lantern light on
                flagstone. Cool blue fog behind leaded glass, warm amber inside.
                Nothing happens here. That is the product.
              </p>
            </div>
            <div className="step">
              <span className="step-num">05 &middot; The window bay</span>
              <h3>The graveyard stays outside</h3>
              <p>
                Deep cushioned window seats set into thick wall. The churchyard
                is the view, never the furniture &mdash; the joke lives in the
                wayfinding, the comfort lives in the room.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- the reference ---------------- */}
      <section className="band band-warm">
        <div className="wrap-narrow">
          <p className="eyebrow">The reference</p>
          <h2>Bride of Frankenstein, 1935</h2>
          <p className="lede">
            The Monster, hunted and exhausted, follows the sound of a violin to
            a cottage in the woods. A blind hermit takes him in, gives him bread
            and wine, builds up the fire, and plays. It is the only scene in the
            film where he is at peace.
          </p>
          <p>
            That is not a thematic parallel &mdash; it is the same transaction.
            A guest who has been walking all day is given a chair, warmth,
            something to eat and drink, and quiet. And the hermit&rsquo;s
            blindness carries the part that is otherwise hard to name: in a
            theme park you are continuously being looked at, photographed, and
            performing enjoyment for your family.{" "}
            <strong>Here, nothing is expected of you.</strong>
          </p>
          <p>
            It also supplies the sound floor. The violin is diegetic, it is
            period-correct, and it gives us a reason for soft acoustic music in
            a room where a generic ambient track would feel like a spa.
          </p>
        </div>
      </section>

      {/* ---------------- process / service / safety ---------------- */}
      <section className="band band-cooling">
        <div className="wrap">
          <p className="eyebrow">Operations</p>
          <h2>Process, service, safety</h2>

          <div className="cols">
            <div>
              <div className="col-rule" />
              <h3>Process</h3>
              <p>
                Arrival on a return time, with the rest window carried on the
                ticket &mdash; but no visible countdown, because watching a
                clock is the opposite of resting. One soft notification near the
                end. Batched arrivals let the room itself signal departure: the
                light cycle completing, a distant horn from the village. Nobody
                is singled out. Entry and exit are separate, so arriving and
                departing guests never cross.
              </p>
            </div>
            <div>
              <div className="col-rule" />
              <h3>Service</h3>
              <p>
                An in-costume attendant serves simple refreshments. Guest
                Relations occupies a sealed alcove off the entry path &mdash;
                inside the threshold, outside the room. Ticket and account
                issues get resolved on the way in, capturing a guest need that
                currently sends people to a second line in the sun, and keeping
                the hardest conversations in the park out of the quiet.
              </p>
            </div>
            <div>
              <div className="col-rule" />
              <h3>Safety</h3>
              <p>
                Custodial staff in Darkmoor costume maintain the space
                continuously, wiping tables and seating between guests, under a
                quiet protocol: pre-dampened cloths rather than trigger sprays,
                no wheeled carts inside, soft-soled shoes, cleaning timed to
                turnover. A costumed figure moving slowly through the room reads
                as part of the environment rather than as maintenance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- churchyard ---------------- */}
      <section className="band band-cold">
        <div className="wrap">
          <p className="eyebrow">Wayfinding</p>
          <h2>The rules are on the stones</h2>
          <p className="lede">
            House rules read as prohibitions when they are posted on a sign. Cut
            into headstones along the entry path, guests read them for pleasure
            and follow them anyway.
          </p>

          <div className="churchyard">
            <div className="stone stone-tilt-a">
              Here lies Silent Sam
              <br />
              He whispered ever,
              <br />
              shouted never
            </div>
            <div className="stone stone-tilt-b">
              In memory of
              <br />
              Constance Ringer
              <br />
              Her telephone
              <br />
              sounded but once
            </div>
            <div className="stone stone-tilt-c">
              Half an hour
              <br />
              is granted
              <br />
              Eternity is
              <br />
              available elsewhere
            </div>
            <div className="stone stone-tilt-b">
              Here lies Greedy Grace
              <br />
              She saved six chairs
              <br />
              and lost her place
            </div>
            <div className="stone stone-tilt-a">
              Here lies Agnes Pell
              <br />
              Who asked for nothing
              <br />
              and received it
            </div>
          </div>

          {/* <p className="caption">
            Roughly a third of the stones carry no instruction at all, so the set
            reads as a churchyard rather than as a wall of rules. Anything
            legally load-bearing &mdash; capacity, accessibility, allergens,
            return-time policy &mdash; stays on plain signage in normal type.
          </p> */}
        </div>
      </section>

      {/* ---------------- research ---------------- */}
      {/* <section className="band band-paper">
        <div className="wrap">
          <p className="eyebrow">Supporting research</p>
          <h2>Rest is a measured driver</h2>
          <p className="lede">
            The instinct behind this room is backed by three separate bodies of
            evidence and one honest gap.
          </p>

          <div className="findings">
            <div className="finding">
              <h3>Rest areas already sit in the satisfaction model</h3>
              <p>
                Theme park satisfaction research identifies rest areas alongside
                atmosphere, rides, crowding, and price as a measured dimension of
                the visit. Industry complaint analysis puts physical discomfort
                from missing amenities &mdash; benches, shade, accessible routes
                &mdash; among the leading reasons guests leave unhappy.
                <span className="source">
                  Ryan et al.; Katapult, global visitor complaint analysis
                </span>
              </p>
            </div>

            <div className="finding">
              <h3>Crowding converts into lost loyalty</h3>
              <p>
                Perceived crowding measurably reduces satisfaction and return
                intent, with the effect running through emotion rather than
                directly. Broader tourism work attributes it to stimulation
                overload from high human density. Crowding is not merely
                unpleasant; it is a churn mechanism.
                <span className="source">
                  Journal of Destination Marketing &amp; Management, 2020;
                  Leisure Sciences, 2022
                </span>
              </p>
            </div>

            <div className="finding">
              <h3>Attention Restoration Theory describes exactly this room</h3>
              <p>
                Kaplan and Kaplan hold that directed attention is a finite
                resource that fatigues, and recovers in environments that make
                fewer cognitive demands. Restorative settings are defined by four
                properties &mdash; being away, soft fascination, extent, and
                compatibility. A hearth, mist, and a room with nothing to
                accomplish satisfies all four by design.
                <span className="source">
                  Kaplan, Journal of Environmental Psychology, 1995
                </span>
              </p>
            </div>

            <div className="finding">
              <h3>Quiet rooms are established practice &mdash; framed narrowly</h3>
              <p>
                Sesame Place, LEGOLAND New York, Aquatica Orlando, SeaWorld, and
                Discovery Cove all operate quiet rooms as autism and sensory
                accommodations. The certifying body argues they reduce escalation
                incidents that consume security and management resources. Those
                rooms are small, clinical, back-of-house, and access-gated. This
                concept is themed, scaled, in-land, and offered to every guest
                &mdash; while still serving the population the category was built
                for.
                <span className="source">
                  IBCCES Certified Autism Center program; park accessibility
                  documentation
                </span>
              </p>
            </div>

            <div className="finding">
              <h3>The gap, stated plainly</h3>
              <p>
                No published study quantifies guests leaving a park mid-day
                specifically to rest. That argument is a frontline operational
                observation, not a research finding, and is presented as such.
                The number that would prove it &mdash; exit scan and re-entry
                data &mdash; is already in our systems.
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* ---------------- the ask ---------------- */}
      {/* <section className="band band-dark">
        <div className="wrap">
          <p className="eyebrow">The ask</p>
          <h2>What we need to proceed</h2>
          <p className="lede">
            Approval to develop The Hermit&rsquo;s Cabin as a single pilot in
            Dark Universe, with the remaining four lands held until it is
            measured.
          </p>

          <ol className="ask-list">
            <li>
              Confirm the concept against existing Darkmoor backstory and
              naming, and clear the <em>Bride of Frankenstein</em> reference with
              creative leadership.
            </li>
            <li>
              Pull exit-scan and re-entry data for the current season to size the
              mid-day departure problem in real numbers.
            </li>
            <li>
              Price the three-role staffing model. This is the largest recurring
              cost and the line most likely to shrink the program from five rooms
              to one.
            </li>
            <li>
              Identify a location, with priority given to space adjacent to
              existing back-of-house so custodial and refreshment support does
              not cross the quiet room.
            </li>
            <li>
              Agree the success measures: mid-day exit rate, in-park dwell,
              per-guest spend after visit, and satisfaction among guests who use
              the room.
            </li>
          </ol>
        </div>
      </section> */}

      <footer className="foot">
        <div className="wrap">
          <p>
            Internal concept document &middot; The Hermit&rsquo;s Cabin &middot;
            Dark Universe pilot, 1 of 5 &middot; Not for external distribution
          </p>
        </div>
      </footer>
    </main>
  );
}
