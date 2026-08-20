const malateButton = document.getElementById("malateButton");

const g3pButton = document.getElementById("g3pButton");

const info = document.getElementById("info");


// Malate-Aspartate Shuttle

malateButton.addEventListener("click", function () {

    info.innerHTML = `
        <h2>Malate-Aspartate Shuttle</h2>

        <p>
            The malate-aspartate shuttle transfers
            the reducing equivalents of cytosolic NADH
            into the mitochondria.
        </p>

        <p>
            The electrons ultimately produce
            mitochondrial NADH.
        </p>

        <p>
            <strong>ETC entry:</strong> Complex I
        </p>

        <p>
            <strong>Approximate yield:</strong>
            2.5 ATP per NADH
        </p>
    `;

});


// Glycerol-3-Phosphate Shuttle

g3pButton.addEventListener("click", function () {

    info.innerHTML = `
        <h2>Glycerol-3-Phosphate Shuttle</h2>

        <p>
            The glycerol-3-phosphate shuttle transfers
            electrons from cytosolic NADH to FAD.
        </p>

        <p>
            The electrons are transferred to
            coenzyme Q and then into the
            electron transport chain.
        </p>

        <p>
            <strong>ETC entry:</strong> Complex III
        </p>

        <p>
            <strong>Approximate yield:</strong>
            1.5 ATP per NADH
        </p>
    `;

});