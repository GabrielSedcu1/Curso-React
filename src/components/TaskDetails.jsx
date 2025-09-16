import React from "react";
import { useHistory, useParams } from "react-router-dom";

import Button from "./Button";

import "./TaskDetails.css";

const TaskDetails = () => {
  const params = useParams();
  const history = useHistory();

  const handleBackButtonClick = () => {
    history.goBack();
  };

  // Descrições personalizadas para cada tarefa
  const descricoes = {
    "Estudar React": "Revisar componentes, props, estados e hooks para criar interfaces modernas.",
    "Fazer exercícios de lógica": "Praticar problemas de lógica para melhorar o raciocínio em programação.",
    "Praticar CSS": "Treinar flexbox, grid e animações para construir layouts responsivos.",
    "Criar um projeto no GitHub": "Organizar repositórios, versionar código e publicar projetos online.",
    "Ler sobre APIs REST": "Entender endpoints, métodos HTTP e boas práticas de integração.",
    "Estudar Banco de Dados": "Aprender consultas SQL, relacionamentos e modelagem de dados.",
    "Revisar JavaScript": "Relembrar funções, objetos, arrays e manipulação do DOM.",
    "Treinar Bootstrap": "Criar páginas rápidas usando componentes prontos e responsivos.",
    "Aprender sobre Hooks": "Estudar useState, useEffect e criar custom hooks no React.",
    "Configurar projeto no Vercel": "Publicar aplicações web gratuitamente e com deploy automático.",
  };

  const descricao =
    descricoes[params.taskTitle] || "Descrição não disponível para esta tarefa.";

  return (
    <>
      <div className="back-button-container">
        <Button onClick={handleBackButtonClick}>Voltar</Button>
      </div>
      <div className="task-details-container">
        <h2>{params.taskTitle}</h2>
        <p>{descricao}</p>
      </div>
    </>
  );
};

export default TaskDetails;
