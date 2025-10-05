/* Decorator
    - Es una función que recibe un target y retorna una función.
    - Expandir, remover, sobreescribir, etc. sobre la funcion
    - Tiene acceso a la definicion de la clase, no a la instancia
*/
const MyDecorator = () => {
  return (target: Function) => {
    return NewPokemon;
  };
};

class NewPokemon {
  public readonly id: number;
  public name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  scream() {
    console.log(`NO QUIERO GRITAR`);
  }

  speak() {
    console.log(`NO QUIERO HABLAR`);
  }
}

@MyDecorator()
class Pokemon {
  public readonly id: number;
  public name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  scream() {
    console.log(`${this.name.toUpperCase()}!!!`);
  }

  speak() {
    console.log(`${this.name}, ${this.name}`);
  }
}

export const charmander = new Pokemon(4, "Charmander");
charmander.scream();
charmander.speak();
