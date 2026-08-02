import "./Card.css";

function Card({ categoria, tarefa, status }) {

const coresCategoria = {
  "Dia-a-dia": "dia-a-dia",
  "Semanal": "semanal",
  "Mensal": "mensal",
  "Semestral": "semestral",
  "Anual": "anual",
};

const categoriaClasse = coresCategoria[categoria];

  return (
    <article className="card">

      <div className="card__info">
        <input
          type="checkbox"
          checked={status}
          readOnly
        />

        <span className={status ? "card__tarefa concluida" : "card__tarefa"}>
          {tarefa}
        </span>
      </div>

      <span className={`card__categoria ${categoriaClasse}`}>
        {categoria}
      </span>

    </article>
  );
}

export default Card;