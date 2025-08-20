import { useParams } from "react-router-dom";
export default function ProductDetail() {
    const { id } = useParams();
    return (
        <div className="p-6">
            <h2 className="text-2xl font-semibold">DETALLES DE TU GOOTICA</h2>
            <p className="mt-2">Mostranddo inforamción de tu gotica mediante ID: {id}</p>
        </div>
    );
}