interface ComponentCard {
    id: number,
    paragrafo: string,
    descricao: string,
    titulo: string,
}

export default function Card({titulo, id, paragrafo, descricao}: ComponentCard) {
    return (
        <div className="Card m-2.5 p-2.5">
            <h2 className="Card-Text">{titulo} {id}</h2>
            <h3 className="Card-descricao">{descricao}</h3>
            <p className="Card-paragrafo">{paragrafo}</p>
        </div>
    );
};
