const SHORT_FOLLOW_UPS = /^(yes|yeah|yep|sure|okay|ok|please|continue|go on|tell me more|more|details?)[$!.?\s]*$/i;

const INTENT_PATTERNS = [
  ["greeting", /^(hi|hello|hey|good morning|good afternoon|good evening)\b/i],
  ["work_overview", /\b(work|works|project|projects|built|buildings|portfolio|what does he do)\b/i],
  ["contact", /\b(contact|hire|connect|github|linkedin|email|reach)\b/i],
  ["skills", /\b(skill|stack|technology|technologies|tech|tools|language|framework)\b/i],
  ["timeline", /\b(timeline|experience|background|education|journey|milestone)\b/i],
  ["comparison", /\b(compare|comparison|difference|versus|vs\.?|which project|best project)\b/i],
  ["architecture", /\b(architecture|design|system|pipeline|backend|frontend|sensor|model)\b/i],
  ["implementation", /\b(how does|how did|implement|built|build|code|work|working|algorithm)\b/i],
  ["status", /\b(status|active|complete|completed|deployed|live|production)\b/i]
];

function normalize(text = "") {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokens(text) {
  return normalize(text).split(/[\s-]+/).filter((token) => token.length > 2);
}

function editDistance(left, right) {
  const row = Array.from({ length: right.length + 1 }, (_, index) => index);

  for (let i = 1; i <= left.length; i += 1) {
    let diagonal = row[0];
    row[0] = i;

    for (let j = 1; j <= right.length; j += 1) {
      const previous = row[j];
      row[j] = left[i - 1] === right[j - 1]
        ? diagonal
        : Math.min(row[j] + 1, row[j - 1] + 1, diagonal + 1);
      diagonal = previous;
    }
  }

  return row[right.length];
}

function projectScore(project, queryTokens, normalizedQuery) {
  const titleTokens = tokens(project.title);
  const searchableText = normalize(`${project.title} ${project.short} ${project.tags.join(" ")}`);
  let score = searchableText.includes(normalizedQuery) && normalizedQuery.length > 3 ? 8 : 0;

  queryTokens.forEach((queryToken) => {
    titleTokens.forEach((titleToken) => {
      if (titleToken === queryToken) score += 6;
      else if (titleToken.includes(queryToken) || queryToken.includes(titleToken)) score += 3;
      else if (queryToken.length > 4 && editDistance(queryToken, titleToken) <= 2) score += 2;
    });

    if (project.tags.some((tag) => normalize(tag).includes(queryToken))) score += 2;
  });

  return score;
}

function findMentionedProjects(text, projects) {
  const normalizedQuery = normalize(text);
  const queryTokens = tokens(text);

  return projects
    .map((project) => ({ project, score: projectScore(project, queryTokens, normalizedQuery) }))
    .filter(({ score }) => score >= 3)
    .sort((left, right) => right.score - left.score)
    .map(({ project }) => project);
}

function getIntent(text) {
  return INTENT_PATTERNS.find(([, pattern]) => pattern.test(text))?.[0] || "portfolio";
}

function getRecentMessages(history) {
  return [...history].reverse().slice(0, 8);
}

export function analyzeMessage(input, projects, history = []) {
  const normalizedInput = normalize(input);
  const isShortFollowUp = SHORT_FOLLOW_UPS.test(input.trim());
  const isShortRequest = /\b(short|brief|briefly|quick|summary|summarize|in a few words)\b/i.test(input);
  const currentProjects = findMentionedProjects(input, projects);
  const recentMessages = getRecentMessages(history);
  const recentProjectMentions = recentMessages
    .flatMap((message) => findMentionedProjects(message.text, projects))
    .filter((project, index, all) => all.findIndex((item) => item.id === project.id) === index);

  const resolvedProjects = currentProjects.length > 0
    ? currentProjects
    : isShortFollowUp && recentProjectMentions.length === 1
      ? recentProjectMentions
      : [];

  return {
    input,
    normalizedInput,
    intent: getIntent(input),
    isShortFollowUp,
    isShortRequest,
    projects: resolvedProjects,
    project: resolvedProjects.length === 1 ? resolvedProjects[0] : null,
    isAmbiguous: isShortFollowUp && resolvedProjects.length > 1
  };
}

export function buildConversationContext(analysis) {
  const projectContext = analysis.project
    ? `Resolved project: ${analysis.project.title}.`
    : analysis.isAmbiguous
      ? "Several projects were mentioned recently; the visitor's short reply is ambiguous."
      : "No single project was resolved.";

  return [
    `Detected intent: ${analysis.intent}.`,
    `Short follow-up: ${analysis.isShortFollowUp ? "yes" : "no"}.`,
    `Requested concise answer: ${analysis.isShortRequest ? "yes" : "no"}.`,
    projectContext,
    analysis.isShortFollowUp && analysis.project
      ? `Continue the previous discussion about ${analysis.project.title}; do not restart with a generic overview.`
      : analysis.isAmbiguous
        ? "Ask the visitor which project they mean instead of guessing."
        : "Use the current message and recent conversation to answer directly."
  ].join("\n");
}

export function getLocalAssistantResponse(analysis, sampleData) {
  if (analysis.isShortFollowUp && !analysis.project) {
    return "Absolutely. Which project would you like to explore: the Deepfake Detection Web App, TrackBot, or the Autonomous Dustbin System?";
  }

  if (analysis.project) {
    return `${analysis.project.title} ${analysis.project.short} It uses ${analysis.project.tags.join(", ")}. Would you like to explore its architecture, implementation details, or current status?`;
  }

  if (analysis.intent === "skills") {
    return `Kaustav works across ${sampleData.skills.slice(0, -1).join(", ")}, and ${sampleData.skills.at(-1)}. His work combines machine learning with practical IoT and embedded systems. Is there a particular area you'd like to explore?`;
  }

  if (analysis.intent === "contact") {
    return `You can connect with Kaustav on GitHub at ${sampleData.socials.github} or LinkedIn at ${sampleData.socials.linkedin}. For professional enquiries, email kaustav.portfolio@protonmail.com.`;
  }

  if (analysis.intent === "greeting") {
    return "Hi! I can help you explore Kaustav's projects, skills, technologies, and engineering approach. What would you like to know?";
  }

  return `I can help you explore Kaustav's projects, technical skills, and engineering approach. For example, you could ask “How does the deepfake detector work?” or “What technologies does TrackBot use?”`;
}
