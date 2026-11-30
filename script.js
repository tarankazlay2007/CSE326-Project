// Unit IV examples for the Digital Fact-Checking Workflow.
// This file contains language fundamentals only; it does not interact with the page.

// Constants and variables store strings, numbers, and booleans.
const projectName = "Digital Fact-Checking Workflow";
const reviewerName = "Aisha Mehta";
const articleCount = 24;
const evidenceReviewComplete = true;
let claimsAwaitingReview = 18;

// Arithmetic, comparison, and logical operators produce summary values.
const claimCount = 86;
const supportedCount = 52;
const verifiedPercent = Math.round((supportedCount / claimCount) * 100);
const hasPendingWork = claimsAwaitingReview > 0;
const needsAttention = hasPendingWork && !evidenceReviewComplete;

// String methods can trim whitespace, change case, and search text.
const articleTitle = "  A closer look at the 2024 Atlantic season  ";
const cleanTitle = articleTitle.trim();
const upperProjectName = projectName.toUpperCase();
const titleMentionsSeason = cleanTitle.includes("season");

// Objects represent one article, claim, and evidence record.
const article = { title: cleanTitle, publisher: "Northline Journal", status: "In review" };
const firstClaim = { id: "CLM-024", statement: "The Atlantic basin saw 18 named storms in 2024.", status: "Supported", reviewer: reviewerName };
const firstEvidence = { title: "2024 Atlantic season summary", organization: "NOAA", type: "Supporting", year: 2024 };
article.status = "Ready for approval";
firstClaim.comment = "The claim matches the cited season summary.";

// An array groups sample claim objects for review.
const claims = [
  firstClaim,
  { id: "CLM-025", statement: "The season had the highest landfall count on record.", status: "Partially supported", reviewer: reviewerName },
  { id: "CLM-026", statement: "Storm damage exceeded $200 billion.", status: "Unverified", reviewer: reviewerName },
  { id: "CLM-027", statement: "The published storm total conflicts with the official summary.", status: "Contradicted", reviewer: "Jonah Reed" },
  { id: "CLM-028", statement: "The source lacks details to assess this comparison.", status: "Insufficient evidence", reviewer: "Leah Chen" }
];
const evidenceRecords = [firstEvidence, { title: "North Atlantic weather summary", organization: "National Hurricane Center", type: "Contextual", year: 2025 }];

// A normal function accepts parameters and returns the number of matching claims.
function countByStatus(claimList, statusName) {
  const matchingClaims = claimList.filter(function (claim) { return claim.status === statusName; });
  return matchingClaims.length;
}

// Arrow functions demonstrate map and find; filter appears in countByStatus above.
const claimIds = (claimList) => claimList.map((claim) => claim.id);
const findClaim = (claimList, claimId) => claimList.find((claim) => claim.id === claimId);
const sampleIds = claimIds(claims);
const selectedClaim = findClaim(claims, "CLM-024");
const supportedClaims = countByStatus(claims, "Supported");
const unverifiedClaims = countByStatus(claims, "Unverified");

// Local variables exist only inside this function's scope.
function makeSummary(claimList) {
  const total = claimList.length;
  const supported = countByStatus(claimList, "Supported");
  const percent = total === 0 ? 0 : Math.round((supported / total) * 100);
  return { totalClaims: total, supportedClaims: supported, supportedPercent: percent };
}
const reviewSummary = makeSummary(claims);

// Conditions choose a simple review message from the sample data.
let reviewMessage;
if (claimsAwaitingReview === 0) {
  reviewMessage = "No claims are waiting for review.";
} else if (claimsAwaitingReview < 10 || evidenceReviewComplete) {
  reviewMessage = "Claims are in progress; the evidence check is complete.";
} else {
  reviewMessage = "Prioritize the pending evidence review.";
}

// push adds an array item; pop removes the last item.
const queueExample = ["CLM-024", "CLM-025"];
queueExample.push("CLM-026");
const lastQueueItem = queueExample.pop();

// More simple project calculations and string checks.
const evidenceCount = evidenceRecords.length;
const claimHasStormCount = selectedClaim.statement.includes("18 named storms");
const combinedRecordCount = articleCount + claims.length;