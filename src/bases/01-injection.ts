import type {
  Move,
  PokeapiResponse,
} from "../interfaces/pokeapi-response.interface";
import {
  type HttpAdapter,
  AxiosAdapter,
  FetchAdapter,
} from "../api/pokeApi.adapter";

export class Pokemon {
  public id: number;
  public name: string;
  private readonly http: HttpAdapter;

  get imageUrl(): string {
    return `https://pokemon.com/${this.id}.jpg`;
  }

  constructor(id: number, name: string, http: HttpAdapter) {
    this.id = id;
    this.name = name;
    this.http = http;
  }

  scream() {
    console.log(`${this.name.toUpperCase()}!!!`);
  }

  speak() {
    console.log(`${this.name}, ${this.name}`);
  }

  async getMoves(): Promise<Move[]> {
    const data = await this.http.get<PokeapiResponse>(
      "https://pokeapi.co/api/v2/pokemon/4"
    );
    return data.moves;
  }
}

export const charmander = new Pokemon(4, "Charmander", new AxiosAdapter());
console.log(await charmander.getMoves());
export const pikachu = new Pokemon(25, "Pikachu", new FetchAdapter());
console.log(await pikachu.getMoves());
