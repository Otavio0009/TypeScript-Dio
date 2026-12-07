import Card from "./Body_Components/Card";
import Titulo from "./Body_Components/Titulo";

export default function Body() {
    return(
        <div>
            <Titulo titulo="Hello World!"/>

            <Card titulo="Teste" id={1} descricao="Componetizando o typeScript com react" paragrafo="Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Possimus voluptas perferendis quaerat est eligendi excepturi!
            Ad sit nemo quasi voluptates alias veritatis veniam maiores ea, porro amet laborum architecto inventore!"/>

            <Card titulo="Teste" id={2} descricao="Componetizando o typeScript com react" paragrafo="Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Possimus voluptas perferendis quaerat est eligendi excepturi!
            Ad sit nemo quasi voluptates alias veritatis veniam maiores ea, porro amet laborum architecto inventore!"/>
            
            <Card titulo="Teste" id={3} descricao="Componetizando o typeScript com react" paragrafo="Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Possimus voluptas perferendis quaerat est eligendi excepturi!
            Ad sit nemo quasi voluptates alias veritatis veniam maiores ea, porro amet laborum architecto inventore!"/>

            
        </div>
    );
};
