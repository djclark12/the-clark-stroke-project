export interface ResourceLike {
  title: string;
  slug?: string | undefined;
  summary: string;
  topics: string[];
  audiences: string[];
  resourceTypes: string[];
  geography: { scope: string };
  delivery: string[];
  cost: string;
  languages?: string[] | undefined;
  featured: boolean;
  status: "draft" | "published" | "archived";
  lastReviewed: Date;
  nextReviewDue: Date;
}

export interface ResourceQuery {
  q?: string | undefined;
  topic?: string[] | undefined;
  audience?: string[] | undefined;
  type?: string[] | undefined;
  geography?: string | undefined;
  cost?: string | undefined;
  language?: string | undefined;
  delivery?: string | undefined;
  sort?: "relevance" | "alpha" | "reviewed";
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function includesAny(values: string[], selected?: string[]) {
  if (!selected || selected.length === 0) return true;
  const normalized = values.map(normalize);
  return selected.map(normalize).some((value) => normalized.includes(value));
}

export function parseResourceQuery(params: URLSearchParams): ResourceQuery {
  const sort = params.get("sort");
  return {
    q: params.get("q") || undefined,
    topic: params.getAll("topic"),
    audience: params.getAll("audience"),
    type: params.getAll("type"),
    geography: params.get("geography") || undefined,
    cost: params.get("cost") || undefined,
    language: params.get("language") || undefined,
    delivery: params.get("delivery") || undefined,
    sort: sort === "alpha" || sort === "reviewed" ? sort : "relevance",
  };
}

export function isVisibleResource(
  resource: ResourceLike,
  includeDrafts = false,
) {
  if (resource.status === "archived") return false;
  if (resource.status === "draft") return includeDrafts;
  return resource.status === "published";
}

export function filterResources<T extends ResourceLike>(
  resources: T[],
  query: ResourceQuery,
) {
  const text = normalize(query.q || "");
  return resources.filter((resource) => {
    const haystack = normalize(
      [
        resource.title,
        resource.summary,
        ...resource.topics,
        ...resource.audiences,
        ...resource.resourceTypes,
      ].join(" "),
    );
    return (
      (!text || haystack.includes(text)) &&
      includesAny(resource.topics, query.topic) &&
      includesAny(resource.audiences, query.audience) &&
      includesAny(resource.resourceTypes, query.type) &&
      (!query.geography ||
        normalize(resource.geography.scope) === normalize(query.geography)) &&
      (!query.cost || normalize(resource.cost) === normalize(query.cost)) &&
      (!query.language ||
        (resource.languages || [])
          .map(normalize)
          .includes(normalize(query.language))) &&
      (!query.delivery ||
        resource.delivery.map(normalize).includes(normalize(query.delivery)))
    );
  });
}

export function sortResources<T extends ResourceLike>(
  resources: T[],
  sort: ResourceQuery["sort"] = "relevance",
) {
  return [...resources].sort((a, b) => {
    if (sort === "alpha") return a.title.localeCompare(b.title);
    if (sort === "reviewed") {
      return b.lastReviewed.getTime() - a.lastReviewed.getTime();
    }
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.title.localeCompare(b.title);
  });
}

export function sortResourceEntries<T extends { data: ResourceLike }>(
  entries: T[],
  sort: ResourceQuery["sort"] = "relevance",
) {
  return [...entries].sort((a, b) => {
    if (sort === "alpha") return a.data.title.localeCompare(b.data.title);
    if (sort === "reviewed") {
      return b.data.lastReviewed.getTime() - a.data.lastReviewed.getTime();
    }
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    return a.data.title.localeCompare(b.data.title);
  });
}

export function reviewStatus(resource: ResourceLike, today = new Date()) {
  if (resource.status === "draft") return "Draft";
  if (resource.nextReviewDue.getTime() < today.getTime())
    return "Review overdue";
  return "Reviewed";
}
