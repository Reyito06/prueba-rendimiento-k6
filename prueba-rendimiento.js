import http from "k6/http";
import { check, sleep } from "k6";

export const options = {

    stages: [
        { duration: "10s", target: 5 },
        { duration: "20s", target: 10 },
        { duration: "30s", target: 20 },
        { duration: "10s", target: 0 }
    ],

    thresholds: {
        http_req_duration: ["p(95)<1000"],
        http_req_failed: ["rate<0.05"],
        checks: ["rate>0.95"]
    }
};

const URL = "http://localhost:3000/api/estudiantes";

export default function () {

    const respuesta = http.get(URL);

    check(respuesta, {

        "Estado HTTP 200": (r) => r.status === 200,

        "Respuesta en formato JSON": (r) =>
            r.headers["Content-Type"].includes("application/json"),

        "Tiempo menor a 1 segundo": (r) =>
            r.timings.duration < 1000,

        "Contiene estudiantes": (r) =>
            JSON.parse(r.body).estudiantes.length > 0

    });

    sleep(1);
}

export function handleSummary(data) {

    return {
        "resultados/reporte.json": JSON.stringify(data, null, 2)
    };
}