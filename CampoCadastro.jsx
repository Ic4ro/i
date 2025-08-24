import React from "react";
import styles from "./CampoCadastro.module.css";

export default function CampoCadastro() {
  return (
    <div className={styles.cadastroContainer}>
      <div className={styles.cadastroBox}>
        <h1 className={styles.cadastroTitulo}>Cadastro de Paciente</h1>

        {/* ==== Dados pessoais ==== */}
        <div className={styles.formGrid}>
          <div className={styles.inputBox}>
            <label>Nome completo</label>
            <input type="text" placeholder="Digite o nome completo" />
          </div>

          <div className={styles.inputBox}>
            <label>Data de nascimento</label>
            <input type="date" />
          </div>

          <div className={styles.inputBox}>
            <label>Sexo</label>
            <select defaultValue="">
              <option value="" disabled>Selecione</option>
              <option value="masc">Masculino</option>
              <option value="fem">Feminino</option>
            </select>
          </div>

          <div className={styles.inputBox}>
            <label>CPF</label>
            <input type="text" placeholder="Digite o CPF" />
          </div>

          <div className={styles.inputBox}>
            <label>RG</label>
            <input type="text" placeholder="Digite o RG" />
          </div>

          <div className={styles.inputBox}>
            <label>Nome do Pai</label>
            <input type="text" placeholder="Digite o nome do pai" />
          </div>

          <div className={styles.inputBox}>
            <label>Nome da Mãe</label>
            <input type="text" placeholder="Digite o nome da mãe" />
          </div>
        </div>

        {/* ==== Contato ==== */}
        <h2 className={styles.sectionTitulo}>Contato</h2>
        <div className={styles.formGrid}>
          <div className={styles.inputBox}>
            <label>E-mail</label>
            <input type="email" placeholder="Digite o e-mail" />
          </div>
          <div className={styles.inputBox}>
            <label>Telefone</label>
            <input type="text" placeholder="Digite o telefone" />
          </div>
          <div className={styles.inputBox}>
            <label>Celular</label>
            <input type="text" placeholder="Digite o celular" />
          </div>
        </div>

        {/* ==== Endereço ==== */}
        <h2 className={styles.sectionTitulo}>Endereço</h2>
        <div className={styles.formGrid}>
          <div className={styles.inputBox}>
            <label>Logradouro</label>
            <input type="text" placeholder="Rua / Avenida" />
          </div>
          <div className={styles.inputBox}>
            <label>Número</label>
            <input type="text" placeholder="Número" />
          </div>
          <div className={styles.inputBox}>
            <label>CEP</label>
            <input type="text" placeholder="CEP" />
          </div>
          <div className={styles.inputBox}>
            <label>Cidade</label>
            <input type="text" placeholder="Cidade" />
          </div>
          <div className={styles.inputBox}>
            <label>Complemento</label>
            <input type="text" placeholder="Complemento" />
          </div>
        </div>

        {/* ==== Informação da Criança ==== */}
        <h2 className={styles.sectionTitulo}>Informação da Criança</h2>
        <div className={styles.formGrid}>
          <div className={styles.inputBox}>
            <label>Possui diagnóstico do TEA?</label>
            <div className={styles.radioGroup}>
              <label><input type="radio" name="tea" value="sim" /> Sim</label>
              <label><input type="radio" name="tea" value="nao" /> Não</label>
              <label><input type="radio" name="tea" value="investigacao" /> Investigação</label>
            </div>
          </div>

          <div className={styles.inputBox}>
            <label>Data do diagnóstico</label>
            <input type="date" />
          </div>

          <div className={styles.inputBox}>
            <label>Profissional responsável</label>
            <input type="text" placeholder="Nome do médico" />
          </div>

          <div className={styles.inputBox}>
            <label>Especialidade</label>
            <input type="text" placeholder="Especialidade" />
          </div>

          <div className={styles.inputBox}>
            <label>CID informado no laudo</label>
            <input type="text" placeholder="CID" />
          </div>
        </div>

        {/* ==== Botão ==== */}
        <button className={styles.botao}>Cadastrar</button>
      </div>
    </div>
  );
}
