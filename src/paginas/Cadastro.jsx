import React, {useContext} from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { NoticiasContext } from "../componentes/NoticiasContext.jsx";


export default function Cadastro() {
  const { adicionarNoticia } = useContext(NoticiasContext);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const novaNoticia = {
      titulo: data.titulo,
      conteudo: data.conteudo,
      imagem: data.imagem,
      data: new Date().toLocaleDateString(),
    };
    adicionarNoticia(novaNoticia);
    reset();
    navigate("/");
  };


  return (
    <div className="p-6 text-white bg-gray-800 rounded my-8 max-w-md mx-auto">
      <h2 className="text-purple-400 text-2xl mb-4 text-center">
        Cadastrar Notícias
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <input
          {...register("titulo", { required: "Título é obrigatório" })}
          placeholder="Título da notícia"
          className="p-2 rounded bg-gray-700 border border-gray-600 text-white"
        />
        {errors.titulo && (
          <span className="text-red-500">{errors.titulo.message}</span>
        )}

        <textarea
          {...register("conteudo", { required: "Conteúdo é obrigatório" })}
          placeholder="Conteúdo da notícia"
          className="p-2 rounded bg-gray-700 border border-gray-600 text-white"
        />
        {errors.conteudo && (
          <span className="text-red-500">{errors.conteudo.message}</span>
        )}
        
        <input
          {...register("imagem", { required: "URL da imagem é obrigatória" })}
          placeholder="URL da imagem"
          className="p-2 rounded bg-gray-700 border border-gray-600 text-white"
        />
         {errors.imagem && (
          <span className="text-red-500">{errors.imagem.message}</span>
        )}
        
        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-500 p-2 rounded"
        >
          Cadastrar
        </button>
      </form>
    </div>
  );
}
