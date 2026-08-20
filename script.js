const infoTitle = document.getElementById("infoTitle");
const infoDescription = document.getElementById("infoDescription");
const locationText = document.getElementById("location");

const atp = document.getElementById("atp");
const nadh = document.getElementById("nadh");
const nad = document.getElementById("nad");
const fadh = document.getElementById("fadh");
const co2 = document.getElementById("co2");

const enzymes = document.getElementById("enzymes");
const products = document.getElementById("products");

const enzymeDescription =
    document.getElementById("enzymeDescription");

const enzymeInfo =
    document.getElementById("enzymeInfo");

const lacticCard =
    document.getElementById("lacticCard");

const alcoholCard =
    document.getElementById("alcoholCard");


/* =========================
   PYRUVATE
========================= */

function showPyruvate() {

    clearSelection();

    infoTitle.innerHTML = "2 Pyruvate";

    infoDescription.innerHTML = `

        <h3>Starting molecule for fermentation</h3>

        <p>
            Pyruvate can enter either the
            <strong>lactic acid fermentation</strong>
            pathway or the
            <strong>alcoholic fermentation</strong>
            pathway.
        </p>

        <div class="reaction-box">

            <div class="reaction-title">
                Pyruvate
            </div>

            <div class="equation">
                2 Pyruvate
                →
                Lactate
                <strong>OR</strong>
                Acetaldehyde
            </div>

        </div>

        <p>
            <strong>Cellular location:</strong>
            Cytoplasm / Cytosol
        </p>

    `;

    locationText.innerHTML =
        "Cytoplasm / Cytosol";

    clearCounts();

    enzymes.innerHTML = `
        <p>
            Pyruvate is the substrate for both
            fermentation pathways.
        </p>
    `;

    products.innerHTML = `
        Pyruvate can be converted into
        <strong>lactate</strong> or
        <strong>ethanol</strong>.
    `;

    scrollToInfo();
}


/* =========================
   LACTIC ACID FERMENTATION
========================= */

function showLactic() {

    clearSelection();

    lacticCard.classList.add("selected");

    infoTitle.innerHTML =
        "🥛 Lactic Acid Fermentation";

    infoDescription.innerHTML = `

        <p>
            Lactic acid fermentation converts
            pyruvate into lactate while
            regenerating NAD⁺ from NADH.
        </p>

        <p>
            The process occurs in the
            <strong>cytoplasm / cytosol</strong>.
        </p>


        <div class="reaction-box">

            <div class="reaction-title">
                Overall fermentation reaction
            </div>

            <div class="equation">

                2 Pyruvate + 2 NADH + 2 H⁺

                <span class="arrow-equation">
                    →
                </span>

                2 Lactate + 2 NAD⁺

            </div>

        </div>


        <div class="reaction-box">

            <div class="reaction-title">
                Overall glucose-to-lactate equation
            </div>

            <div class="equation">

                C₆H₁₂O₆

                <span class="arrow-equation">
                    →
                </span>

                2 C₃H₆O₃ + 2 ATP

            </div>

        </div>

    `;


    locationText.innerHTML =
        "Cytoplasm / Cytosol";


    /* ENERGY COUNTS */

    atp.innerHTML =
        "2 net";

    nadh.innerHTML =
        "2 → used";

    nad.innerHTML =
        "2 → regenerated";

    fadh.innerHTML =
        "0";

    co2.innerHTML =
        "0";


    /* ENZYME */

    enzymes.innerHTML = `

        <button
            class="enzyme-button"
            onclick="showEnzyme('LDH')">

            Lactate Dehydrogenase

        </button>

    `;


    /* PRODUCTS */

    products.innerHTML = `

        <strong>Final product:</strong>
        2 Lactate

        <br><br>

        <strong>NAD⁺:</strong>
        2 NAD⁺ regenerated

        <br><br>

        <strong>CO₂:</strong>
        None produced

        <br><br>

        <strong>ATP:</strong>
        2 ATP net from the preceding glycolytic
        glucose breakdown

    `;


    enzymeDescription.innerHTML =
        "Click the enzyme above to learn its function.";

    scrollToInfo();
}


/* =========================
   ALCOHOLIC FERMENTATION
========================= */

function showAlcohol() {

    clearSelection();

    alcoholCard.classList.add("selected");

    infoTitle.innerHTML =
        "🍺 Alcoholic Fermentation";


    infoDescription.innerHTML = `

        <p>
            Alcoholic fermentation converts
            pyruvate into ethanol and CO₂.
        </p>

        <p>
            It occurs in the
            <strong>cytoplasm / cytosol</strong>.
        </p>


        <div class="reaction-box">

            <div class="reaction-title">
                Overall fermentation reaction
            </div>

            <div class="equation">

                2 Pyruvate + 2 NADH + 2 H⁺

                <span class="arrow-equation">
                    →
                </span>

                2 Ethanol + 2 CO₂ + 2 NAD⁺

            </div>

        </div>


        <div class="reaction-box">

            <div class="reaction-title">
                Overall glucose-to-ethanol equation
            </div>

            <div class="equation">

                C₆H₁₂O₆

                <span class="arrow-equation">
                    →
                </span>

                2 C₂H₅OH + 2 CO₂ + 2 ATP

            </div>

        </div>


        <h3>Step 1 — Decarboxylation</h3>

        <div class="reaction-box">

            <div class="equation">

                2 Pyruvate

                <span class="arrow-equation">
                    →
                </span>

                2 Acetaldehyde + 2 CO₂

            </div>

        </div>


        <h3>Step 2 — Ethanol formation</h3>

        <div class="reaction-box">

            <div class="equation">

                2 Acetaldehyde + 2 NADH + 2 H⁺

                <span class="arrow-equation">
                    →
                </span>

                2 Ethanol + 2 NAD⁺

            </div>

        </div>

    `;


    locationText.innerHTML =
        "Cytoplasm / Cytosol";


    /* ENERGY COUNTS */

    atp.innerHTML =
        "2 net";

    nadh.innerHTML =
        "2 → used";

    nad.innerHTML =
        "2 → regenerated";

    fadh.innerHTML =
        "0";

    co2.innerHTML =
        "2";


    /* ENZYMES */

    enzymes.innerHTML = `

        <button
            class="enzyme-button"
            onclick="showEnzyme('PDC')">

            Pyruvate Decarboxylase

        </button>


        <button
            class="enzyme-button"
            onclick="showEnzyme('ADH')">

            Alcohol Dehydrogenase

        </button>

    `;


    /* PRODUCTS */

    products.innerHTML = `

        <strong>Final product:</strong>
        2 Ethanol

        <br><br>

        <strong>By-product:</strong>
        2 CO₂

        <br><br>

        <strong>NAD⁺:</strong>
        2 NAD⁺ regenerated

        <br><br>

        <strong>ATP:</strong>
        2 ATP net from the preceding glycolytic
        glucose breakdown

    `;


    enzymeDescription.innerHTML =
        "Click an enzyme above to learn its function.";

    scrollToInfo();
}


/* =========================
   ENZYME INFORMATION
========================= */

function showEnzyme(enzyme) {


    if (enzyme === "LDH") {

        enzymeDescription.innerHTML = `

            <strong>
                Lactate Dehydrogenase (LDH)
            </strong>

            <p>
                LDH catalyzes the reduction of
                pyruvate to lactate.
            </p>

            <div class="equation">

                Pyruvate + NADH + H⁺
                →
                Lactate + NAD⁺

            </div>

            <p>
                NADH is oxidized to NAD⁺,
                allowing NAD⁺ to become available
                for continued glucose metabolism.
            </p>

        `;

    }


    if (enzyme === "PDC") {

        enzymeDescription.innerHTML = `

            <strong>
                Pyruvate Decarboxylase
            </strong>

            <p>
                This enzyme removes a carboxyl group
                from pyruvate.
            </p>

            <div class="equation">

                Pyruvate
                →
                Acetaldehyde + CO₂

            </div>

            <p>
                This reaction releases carbon dioxide
                and produces acetaldehyde.
            </p>

        `;

    }


    if (enzyme === "ADH") {

        enzymeDescription.innerHTML = `

            <strong>
                Alcohol Dehydrogenase
            </strong>

            <p>
                Alcohol dehydrogenase converts
                acetaldehyde into ethanol.
            </p>

            <div class="equation">

                Acetaldehyde + NADH + H⁺
                →
                Ethanol + NAD⁺

            </div>

            <p>
                NADH supplies the electrons required
                for the reduction of acetaldehyde.
            </p>

        `;

    }


    enzymeInfo.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

}


/* =========================
   RESET
========================= */

function resetDiagram() {

    clearSelection();

    infoTitle.innerHTML =
        "Choose a pathway";

    infoDescription.innerHTML = `

        Click either fermentation pathway above
        to see its enzymes, equations, products,
        location, and energy information.

    `;

    locationText.innerHTML =
        "Cytoplasm / Cytosol";

    clearCounts();

    enzymes.innerHTML = `
        <p>
            Select a pathway to see its enzymes.
        </p>
    `;

    products.innerHTML =
        "Select a pathway above.";

    enzymeDescription.innerHTML =
        "Click an enzyme to learn what it does.";

    scrollToInfo();
}


/* =========================
   HELPER FUNCTIONS
========================= */

function clearSelection() {

    lacticCard.classList.remove("selected");

    alcoholCard.classList.remove("selected");

}


function clearCounts() {

    atp.innerHTML = "—";

    nadh.innerHTML = "—";

    nad.innerHTML = "—";

    fadh.innerHTML = "—";

    co2.innerHTML = "—";

}


function scrollToInfo() {

    document.getElementById("infoPanel")
        .scrollIntoView({

            behavior: "smooth",

            block: "center"

        });

}