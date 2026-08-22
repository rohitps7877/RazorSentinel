import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";


// ==========================================
// GET CURRENT FILE DIRECTORY
// ==========================================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// ==========================================
// PREDICT FRAUD
// ==========================================

const predictFraud = (data) => {

    return new Promise((resolve, reject) => {

        const pythonScript = path.join(
            __dirname,
            "../../ml/predict.py"
        );


        // ==========================================
        // START PYTHON
        // ==========================================

        const python = spawn("python", [

            pythonScript,

            String(data.amount),
            String(data.hour),
            String(data.newDevice),
            String(data.locationChanged),
            String(data.transactionsLastHour),
            String(data.averageAmount),
            String(data.networkScore)

        ]);


        let output = "";
        let errorOutput = "";


        // ==========================================
        // PYTHON OUTPUT
        // ==========================================

        python.stdout.on("data", (data) => {

            output += data.toString();

        });


        // ==========================================
        // PYTHON ERROR
        // ==========================================

        python.stderr.on("data", (data) => {

            errorOutput += data.toString();

        });


        // ==========================================
        // PYTHON FINISHED
        // ==========================================

        python.on("close", (code) => {

            if (code !== 0) {

                console.error(
                    "ML service error:",
                    errorOutput
                );

                return reject(
                    new Error("ML prediction failed")
                );

            }


            try {

                const result =
                    JSON.parse(output.trim());

                resolve(result);

            } catch (error) {

                console.error(
                    "Invalid ML response:",
                    output
                );

                reject(error);

            }

        });

    });

};


// ==========================================
// EXPORT
// ==========================================

export default predictFraud;