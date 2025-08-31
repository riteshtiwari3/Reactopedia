import { create } from "zustand";
import { persist } from "zustand/middleware";

const useArticleStore = create(
  persist(
    (set, get) => ({
      currentUser: null,
      articles: [],

      setCurrentUser: (username) => set({ currentUser: username }),

      addArticle: (article) => {
        const user = get().currentUser;
        if (!user) return;

        const newArticle = {
          ...article,
          author: user,
          id: Date.now(), // Unique ID
        };

        set({ articles: [...get().articles, newArticle] });
      },

      getUserArticles: () => {
        const user = get().currentUser;
        return get().articles.filter((a) => a.author === user);
      },

      getAllArticles: () => {
        return get().articles;
      },

      deleteArticle: (id) => {
        const user = get().currentUser;
        if (!user) return;

        const updatedArticles = get().articles.filter(
          (a) => !(a.author === user && a.id === id)
        );

        set({ articles: updatedArticles });
      },
    }),
    {
      name: "article-storage",
    }
  )
);

export default useArticleStore;
