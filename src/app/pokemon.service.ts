import { Injectable,signal,computed   } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

kantoPokemons = signal([
  {name:'pikachu' , type: 'Electric', heldItem:'Light ball', description:'The Mouse Pokemon' },
  {name:'Scyther' , type: 'Bug/Flying', heldItem:'Razor Claw', description:'The Mantis pokemon' },
  {name:'Mewtwo' , type: 'Psychic', heldItem:'Life Orb', description:'The Genetic pokemon' },
  {name:'Vaporeon' , type: 'Water', heldItem:'Tanky', description:'The bubble jet pokemon' },
  {name:'Arcanine' , type: 'Fire', heldItem:'Sitrus Berry', description:'The legendary pokemon' },
  {name:'Bulbasaur' , type: 'Grass/Poison', heldItem:'Miracle Seed', description:'The seed pokemon' },

  
]);

johtoPokemons = signal ([
  {name:'Typhlosion' , type: 'Fire', heldItem:'Choice specs', description:'The Volcano pokemon' },
  {name:'Wobbuffet' , type: 'Psychic', heldItem:'sitrus berry', description:'The patient pokemon' },
  {name:'Rhydon' , type: 'Ground/Rock', heldItem:'Eviolite', description:'The Drill pokemon' },
  {name:'Snorlax' , type: 'Normal', heldItem:'Chesto Berry', description:'The Sleeping pokemon' },
  {name:'Entei' , type: 'Fire', heldItem:'Choice Band', description:'The Volcano pokemon' },
  {name:'Lugia' , type: 'Psychic/Flying', heldItem:'Rocky helmet', description:'The Diving pokemon' },


  
]);
hoennPokemons = signal([
  {name:'Grovyle' , type: 'Grass', heldItem:'Eviolite', description:'The Volcano pokemon' },
  {name:'Blaziken' , type: 'Fire/Fighting', heldItem:'Attck weight', description:'The Blaze pokemon' },
  {name:'Swampert' , type: 'Water/Ground', heldItem:'Rindo Berry', description:'The Mud Fish pokemon' },
  {name:'Taillow' , type: 'Normal/Flying', heldItem:'Charti Berry', description:'The TinySwallow pokemon' },
  {name:'Hariyama' , type: 'Fighting', heldItem:'Assault Vest', description:'The Arm Thrust  pokemon' },
  {name:'Zangoose' , type: 'Normal', heldItem:'Toxic Orb', description:'The Cat Ferret pokemon' },

]);

martItems = signal([
  {id:1, name:'Nugget' , price:'$10,000'},
  {id:2, name:'Big Mushroom' , price:'$5,000'},
  {id:3, name:'Star Piece' , price:'$9,800'},
  {id:4, name:'Stardust' , price:'$2,000'},
  {id:5, name:'Tiny Mushroom' , price:'$500'},
  {id:6, name:'Blue Shard' , price:'$3,000'},
  {id:7, name:'Green Shard' , price:'$3,000'},
  {id:8, name:'Red Shard' , price:'$3,000'},
  {id:9, name:'Shoal Salt' , price:'$7,000'},
  {id:10, name:'Shoal Shell' , price:'$7,000'},

]);
 private cartItems = signal<any[]>([]);
  cart = this.cartItems.asReadonly();

  totalPrice = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.price, 0)
  );

  addToCart(item: any) {
    this.cartItems.update(current => [...current, item]);
  }

  clearCart() {
    this.cartItems.set([]);
  }
}


