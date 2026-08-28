// =====================================================================
// STRAPI LOADER — plugs Strapi into Astro's content collections.
// ---------------------------------------------------------------------
// Because of this file, every component reads content the same way it
// always did — `getCollection('services')`, `getEntry('global', ...)` —
// and Astro handles caching, type-checking and change detection. The only
// difference is where the content comes from.
//
// Collections are declared in src/content.config.ts. You should not need
// to edit this file.
// =====================================================================
import type { Loader, LoaderContext } from 'astro/loaders';
import { fetchCollection, fetchSingle, type StrapiQuery } from './strapi';

interface CollectionOptions extends StrapiQuery {
  /** Strapi's plural API id, e.g. 'services'. */
  endpoint: string;
  /** Builds the Astro entry id from a Strapi entry. Defaults to its slug or documentId. */
  id?: (entry: any) => string;
  /** Reshapes an entry before it is validated and stored. May be async. */
  transform?: (entry: any) => unknown | Promise<unknown>;
  /**
   * Returns the markdown to render into `entry.rendered`, for <Content />
   * support. Receives the entry *after* `transform`, so rewrites made there
   * (such as repointing image URLs) are what actually gets rendered.
   */
  body?: (entry: any) => string | Promise<string>;
  /**
   * Markdown fields to pre-render to HTML. Each named field `x` gains a
   * sibling `xHtml`. Used for the prose blocks on the page singletons, so
   * an editor's **bold** and [links] come through.
   */
  renderFields?: string[];
}

const defaultId = (entry: any) => String(entry.slug ?? entry.documentId ?? entry.id);

async function storeEntries(
  entries: any[],
  options: Pick<CollectionOptions, 'id' | 'transform' | 'body' | 'renderFields'>,
  context: LoaderContext
) {
  const { store, parseData, generateDigest, renderMarkdown } = context;
  const { id = defaultId, transform, body, renderFields } = options;

  store.clear();

  for (const entry of entries) {
    const raw: any = transform ? await transform(entry) : entry;

    for (const field of renderFields ?? []) {
      if (typeof raw[field] === 'string') {
        raw[`${field}Html`] = (await renderMarkdown(raw[field])).html;
      }
    }

    const entryId = id(entry);
    const data = await parseData({ id: entryId, data: raw as Record<string, unknown> });

    store.set({
      id: entryId,
      data,
      digest: generateDigest(raw),
      ...(body ? { rendered: await renderMarkdown(await body(raw)) } : {}),
    });
  }
}

/** A Strapi collection type -> an Astro collection with one entry per record. */
export function strapiCollection(options: CollectionOptions): Loader {
  return {
    name: `strapi:${options.endpoint}`,
    async load(context) {
      const { endpoint, populate, sort } = options;
      context.logger.info(`Loading ${endpoint} from Strapi`);
      await storeEntries(await fetchCollection(endpoint, { populate, sort }), options, context);
    },
  };
}

/**
 * A Strapi single type -> an Astro collection holding exactly one entry,
 * always under the id 'default'. Read it with getEntry('global', 'default')
 * — or better, the named helpers in src/lib/content.ts.
 */
export function strapiSingle(options: Omit<CollectionOptions, 'id' | 'sort'>): Loader {
  return {
    name: `strapi:${options.endpoint}`,
    async load(context) {
      const { endpoint, populate } = options;
      context.logger.info(`Loading ${endpoint} from Strapi`);
      const entry = await fetchSingle(endpoint, { populate });
      await storeEntries([entry], { ...options, id: () => 'default' }, context);
    },
  };
}
