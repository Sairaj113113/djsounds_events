"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

export type Idea = {
  id: string;
  title: string;
  image: string;
  category: string;
  description: string;
};

type IdeasContextType = {
  ideas: Idea[];
  addIdea: (idea: Idea) => void;
  removeIdea: (id: string) => void;
  clearIdeas: () => void;
  isSaved: (id: string) => boolean;
};

const IdeasContext = createContext<
  IdeasContextType | undefined
>(undefined);

export function IdeasProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [ideas, setIdeas] = useState<Idea[]>([]);

  useEffect(() => {
    const savedIdeas =
      localStorage.getItem("ideas");

    if (savedIdeas) {
      setIdeas(JSON.parse(savedIdeas));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "ideas",
      JSON.stringify(ideas)
    );
  }, [ideas]);

  const addIdea = (idea: Idea) => {
    const exists = ideas.find(
      (item) => item.id === idea.id
    );

    if (!exists) {
      setIdeas([...ideas, idea]);
    }
  };

  const removeIdea = (id: string) => {
    setIdeas(
      ideas.filter(
        (item) => item.id !== id
      )
    );
  };

  const clearIdeas = () => {
    setIdeas([]);
  };

  const isSaved = (id: string) => {
    return ideas.some(
      (item) => item.id === id
    );
  };

  return (
    <IdeasContext.Provider
      value={{
        ideas,
        addIdea,
        removeIdea,
        clearIdeas,
        isSaved,
      }}
    >
      {children}
    </IdeasContext.Provider>
  );
}

export function useIdeas() {
  const context =
    useContext(IdeasContext);

  if (!context) {
    throw new Error(
      "useIdeas must be used inside IdeasProvider"
    );
  }

  return context;
}