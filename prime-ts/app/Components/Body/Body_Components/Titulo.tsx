interface Titulo {
    titulo: string
}

export default function Titulo({titulo}: Titulo) {
    return(
        <div className="m-2.5 p-2.5">
            <h1 className="titulo">{titulo}</h1>
        </div>
    );
};
