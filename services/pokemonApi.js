const BASE_URL = 'https://pokeapi.co/api/v2';

const cache = new Map();

async function fetchJson(url) {
  if (cache.has(url)) return cache.get(url);

  const response = await fetch(url);
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('NOT_FOUND');
    }
    throw new Error('API_ERROR');
  }

  const data = await response.json();
  cache.set(url, data);
  return data;
}

export function normalizePokemonSummary(raw, details) {
  const id = raw.id || details?.id;
  const name = capitalizeName(raw.name || details?.name);
  const types = details?.types?.map((t) => t.type.name) || raw.types || [];
  const image =
    details?.sprites?.other?.['official-artwork']?.front_default ||
    details?.sprites?.front_default ||
    raw.image ||
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

  return {
    id,
    name,
    number: String(id).padStart(3, '0'),
    types,
    image,
    primaryType: types[0] || 'normal',
  };
}

export function normalizePokemonDetail(pokemon, species, evolutionNames) {
  const summary = normalizePokemonSummary({ id: pokemon.id, name: pokemon.name }, pokemon);

  const description =
    species?.flavor_text_entries
      ?.filter((entry) => entry.language.name === 'en' || entry.language.name === 'pt')
      ?.find((entry) => entry.language.name === 'pt')?.flavor_text ||
    species?.flavor_text_entries?.find((entry) => entry.language.name === 'en')?.flavor_text ||
    'Descrição não disponível.';

  const stats = pokemon.stats.map((stat) => ({
    name: mapStatName(stat.stat.name),
    value: stat.base_stat,
  }));

  return {
    ...summary,
    height: (pokemon.height / 10).toFixed(1),
    weight: (pokemon.weight / 10).toFixed(1),
    description: description.replace(/\f/g, ' ').replace(/\n/g, ' '),
    stats,
    evolutionLine: evolutionNames.join(' → '),
  };
}

function mapStatName(name) {
  const map = {
    hp: 'HP',
    attack: 'Ataque',
    defense: 'Defesa',
    'special-attack': 'Ataque especial',
    'special-defense': 'Defesa especial',
    speed: 'Velocidade',
  };
  return map[name] || name;
}

function capitalizeName(name) {
  if (!name) return '';
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function extractIdFromUrl(url) {
  const match = url.match(/\/pokemon\/(\d+)\//);
  return match ? parseInt(match[1], 10) : null;
}

export async function fetchPokemonList(limit = 151) {
  const data = await fetchJson(`${BASE_URL}/pokemon?limit=${limit}`);
  return data.results.map((item) => {
    const id = extractIdFromUrl(item.url);
    return normalizePokemonSummary(
      {
        id,
        name: item.name,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
        types: [],
      },
      null
    );
  });
}

export async function fetchPokemonById(id) {
  return fetchJson(`${BASE_URL}/pokemon/${id}`);
}

export async function searchPokemonByName(name) {
  const query = name.trim().toLowerCase();
  if (!query) return [];

  try {
    const pokemon = await fetchJson(`${BASE_URL}/pokemon/${query}`);
    return [normalizePokemonSummary({ id: pokemon.id, name: pokemon.name }, pokemon)];
  } catch (error) {
    if (error.message === 'NOT_FOUND') return [];
    throw error;
  }
}

export async function fetchPokemonDetails(id) {
  const pokemon = await fetchPokemonById(id);
  const species = await fetchJson(pokemon.species.url);
  let evolutionNames = [capitalizeName(pokemon.name)];

  try {
    const evolutionChain = await fetchJson(species.evolution_chain.url);
    evolutionNames = extractEvolutionNames(evolutionChain.chain);
  } catch {
    evolutionNames = [capitalizeName(pokemon.name)];
  }

  return normalizePokemonDetail(pokemon, species, evolutionNames);
}

function extractEvolutionNames(chain) {
  const names = [];

  function walk(node) {
    if (!node) return;
    names.push(capitalizeName(node.species.name.replace('-', ' ')));
    if (node.evolves_to?.length) {
      node.evolves_to.forEach(walk);
    }
  }

  walk(chain);
  return [...new Set(names)];
}

export async function enrichPokemonList(ids) {
  const uniqueIds = [...new Set(ids)];
  const pokemons = await Promise.all(
    uniqueIds.map(async (id) => {
      try {
        const raw = await fetchPokemonById(id);
        return normalizePokemonSummary({ id, name: raw.name }, raw);
      } catch {
        return null;
      }
    })
  );
  return pokemons.filter(Boolean);
}

export function mapApiError(error) {
  if (error?.message === 'NOT_FOUND') return 'Pokémon não encontrado.';
  if (error?.message === 'API_ERROR') return 'Erro ao conectar com a PokéAPI. Tente novamente.';
  return 'Ocorreu um erro inesperado.';
}
