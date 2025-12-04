/*
 * Archivo: js/exercises_part2.js
 * Contiene el ejercicio de Reading Part 2 (Open Cloze) 'The New High-Speed Train'.
 * NOTA: La propiedad 'reading_text' se ha añadido para completar el ejercicio.
 */

const EXERCISE_G = {
    "title": "The New High-Speed Train",
    "view": "Open Cloze (Part 2)",
    "text_preview": "The new high-speed train is the fastest one ever (1) ____ built. Travelling at over 600 km/h, it (2) ____ faster than most airplanes.",
    // Texto completo añadido para el contexto del examen
    "reading_text": "The new high-speed train is the fastest one ever (1) ____ built. Travelling at over 600 km/h, it (2) ____ faster than most airplanes. Its success is due to the use of magnetic levitation, which (3) ____ it to float above the tracks. This technology reduces friction, making the journey smoother and more (4) ____ for passengers. The trains are also designed with comfort in mind: seats are spacious and (5) ____ adjustable for long journeys. Onboard services include Wi-Fi and a variety of food (6) ____. It is remarkable how engineers managed to combine speed, safety, and (7) ____ in a single design. Many passengers agree that taking this train is not only (8) ____ but also an unforgettable experience.",
    "questions": [
        { "id": "r1_q1", "text": "The new high-speed train is the fastest one ever (1) ____ built.", "answer": "been", "explanation": "La forma correcta es 'been built'. Se necesita la forma del participio perfecto pasivo." },
        { "id": "r1_q2", "text": "Travelling at over 600 km/h, it (2) ____ faster than most airplanes.", "answer": "is", "explanation": "Se usa 'is' en presente simple para describir un hecho." },
        { "id": "r1_q3", "text": "Its success is due to the use of magnetic levitation, which (3) ____ it to float above the tracks.", "answer": "allows", "explanation": "'Allows it to float' muestra correctamente la función de la levitación magnética." },
        { "id": "r1_q4", "text": "This technology reduces friction, making the journey smoother and more (4) ____ for passengers.", "answer": "comfortable", "explanation": "Se requiere un adjetivo para describir el viaje; 'comfortable' (cómodo) es la opción más coherente." },
        { "id": "r1_q5", "text": "The trains are also designed with comfort in mind: seats are spacious and (5) ____ adjustable for long journeys.", "answer": "fully", "explanation": "'Fully adjustable' (totalmente ajustable) es la colocación correcta." },
        { "id": "r1_q6", "text": "Onboard services include Wi-Fi and a variety of food (6) ____.", "answer": "options", "explanation": "'Food options' (opciones de comida) se refiere correctamente a las comidas disponibles." },
        { "id": "r1_q7", "text": "It is remarkable how engineers managed to combine speed, safety, and (7) ____ in a single design.", "answer": "efficiency", "explanation": "'Efficiency' (eficiencia) encaja en el contexto del diseño técnico y operacional." },
        { "id": "r1_q8", "text": "Many passengers agree that taking this train is not only (8) ____ but also an unforgettable experience.", "answer": "exciting", "explanation": "'Exciting' (emocionante) concuerda con la estructura 'not only... but also...' y el sentimiento descrito por los pasajeros." }
    ]
};

const ALL_PART2_EXERCISES = [EXERCISE_G];