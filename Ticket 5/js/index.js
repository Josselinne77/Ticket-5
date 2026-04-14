function verificarAcceso() {
    try {
        let isPaid = document.getElementById("paid").checked;
        let plan = document.getElementById("plan").value;

        // Validación: plan vacío
        if (plan === "") {
            throw new Error("Debe seleccionar un plan");
        }

        // Validación: plan válido
        if (plan !== "basic" && plan !== "premium") {
            throw new Error("Plan inválido");
        }

        let accessLevel;

        // 🔥 LÓGICA EXACTA DEL TICKET
        if (!isPaid) {
            accessLevel = "blocked";
        } else if (plan === "premium") {
            accessLevel = "full";
        } else {
            accessLevel = "limited";
        }

        document.getElementById("res").innerText =
            "Acceso: " + accessLevel;

    } catch (error) {
        document.getElementById("res").innerText =
            "Error: " + error.message;
    }
}