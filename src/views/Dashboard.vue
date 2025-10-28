<template>
  <div class="dashboard">
    <Navbar />
    <div class="container">
      <!-- Main container -->
      <nav class="level">
        <!-- Left side -->
        <div class="level-left">
          <div class="level-item">
            <h4 name="title" class="title is-4">Seu gerenciador digital de contatos</h4>
          </div>
        </div>

        <!-- Right side -->
        <div class="level-right">
          <div class="level-item">
            <b-button
              data-cy="addNewContact"
              label="+"
              type="is-success"
              @click="showContactAddModel = true"
            />
          </div>
          <div class="level-item">
            <div class="field has-addons">
              <p class="control">
                <input
                  class="input"
                  type="text"
                  v-model="searchInput"
                  placeholder="Número do Whats"
                />
              </p>
              <p class="control">
                <button class="button is-primary" @click="search">
                  Buscar
                </button>
              </p>
            </div>
          </div>
        </div>
      </nav>

      <div id="loader" v-if="isLoading === true">
        <img src="../assets/loading.gif" alt="Loader" />
      </div>

      <article class="message is-danger" v-if="contactList.length === 0">
        <div class="message-body">
          Contato não encontrado :(
        </div>
      </article>

      <div
        data-cy="contactList"
        class="columns is-multiline"
        v-if="isLoading === false"
      >
        <div
          class="column is-4"
          v-for="contact in contactList"
          :key="contact._id"
        >
          <div class="card">
            <div class="card-content">
              <div class="media">
                <div class="media-left">
                  <figure class="image is-48x48">
                    <img src="../assets/whatsapp.svg" alt="logo whatsapp" />
                  </figure>
                </div>
                <div class="media-content">
                  <p class="title is-4">{{ contact.name }}</p>
                  <p class="subtitle is-6">{{ contact.number }}</p>
                </div>
              </div>

              <div class="content">
                {{ contact.description }}
              </div>
            </div>
            <footer class="card-footer">
              <a :href="zaplink(contact.number)" class="card-footer-item">Conversar</a>
              <a data-cy="btn-remove" href="#" class="card-footer-item" @click="remove(contact._id)">Apagar</a>
            </footer>
          </div>
        </div>
      </div>
      <b-modal
        v-model="showContactAddModel"
        has-modal-card
        trap-focus
        :destroy-on-hide="false"
        aria-role="dialog"
        aria-label="Example Modal"
        aria-modal
      >
        <form action="">
          <div class="modal-card" style="width: 450px">
            <header class="modal-card-head">
              <p class="modal-card-title">Novo Contato</p>
              <button
                type="button"
                class="delete"
                @click="showContactAddModel = false"
              />
            </header>
            <section class="modal-card-body">
              <div class="field input-name">
                <input
                  data-cy="name"
                  class="input is-primary input-name"
                  v-model="form.name"
                  placeholder="Nome completo"
                />
                <small class="has-text-danger" v-if="erroname === true"
                  >Nome é obrigatório</small
                >
              </div>
              <div class="field input-number">
                <input
                  data-cy="number"
                  class="input is-primary"
                  v-model="form.number"
                  placeholder="Whatsapp"
                />
                <small class="has-text-danger" v-if="erronumber === true"
                  >Whatsapp é obrigatório</small
                >
              </div>
              <div class="field text-description">
                <textarea
                  data-cy="description"
                  class="textarea input is-primary"
                  v-model="form.description"
                  placeholder="Assunto"
                ></textarea>
                <small class="has-text-danger" v-if="errodescription === true"
                  >Assunto é obrigatório</small
                >
              </div>
            </section>
            <footer class="modal-card-foot">
              <b-button
                data-cy="saveButton"
                label="Cadastrar"
                type="button is-success"
                @click="create"
              />
            </footer>
          </div>
        </form>
      </b-modal>
      <!-- 
    <ul>
      <li v-for="contact in contactList" :key="contact.id">
        <span>{{contact.name}}</span> <br>
        <small>{{contact.number}}</small> <br>
        <small>{{contact.description}}</small> <br>
        <button>Conversar</button>
        <button>Apagar</button>
      </li>
    </ul> -->
    </div>
  </div>
</template>

<script>
// @ is an alias to /src
import Navbar from '@/components/Navbar.vue'

export default {
  name: "Dashboard",
  components: {
    Navbar
  },
  data() {
    return {
      isLoading: false,
      contactList: [],
      erroname: false,
      erronumber: false,
      errodescription: false,
      showContactAddModel: false,
      searchInput: "",
      form: {
        name: "",
        number: "",
        description: "",
      },
    };
  },
  methods: {
    zaplink(number) {
      return `https://api.whatsapp.com/send?phone=55${number}`
    },
    search() {
      // console.log(this.searchInput)
      this.isLoading = true;
      if (this.searchInput != "") {
        this.contactList = this.contactList.filter(
          (contact) =>
            contact.number === this.searchInput ||
            contact.name === this.searchInput
        );
        this.isLoading = false;
      } else {
        this.list();
      }
    },

    create() {
      this.erroname = false;
      this.erronumber = false;
      this.errodescription = false;

      if (this.form.name === "") {
        this.erroname = true;
      }
      if (this.form.number === "") {
        this.erronumber = true;
      }
      if (this.form.description === "") {
        this.errodescription = true;
      }

      if (
        this.erroname === false &&
        this.erronumber === false &&
        this.errodescription === false
      ) {
        window.axios.post("/contacts", this.form).then(async (res) => {
          await res.data;
          this.showContactAddModel = false;
          this.list();
        });
      }
    },

    remove(contactId) {

      window.axios.delete('/contacts/' + contactId).then(async(res) =>{
        await res.data
        this.list()
      })
    },

    list() {
      this.isLoading = true;
      window.axios.get("/contacts").then(async (res) => {
        this.contactList = await res.data;
        this.isLoading = false;
      });
    },
  },
  mounted() {
    this.list();
  },
};
</script>
