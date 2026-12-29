// Replace only the identical starter body on the two articles reported as duplicates.
export const searchArticleBodies: Record<string, string> = {
  "designing-multi-tenant-saas-architecture": `## Start with the tenant boundary

A tenant is the customer organization whose users and information must stay separate from other customers. In a store management application, one company might operate several stores. Decide whether the tenant represents that company or an individual store before designing permissions, reports, and billing.

Write down which resources belong to a tenant, which users can access them, and which operations administrators may perform across tenants. This ownership model should guide the database and application design.

## Compare pooled, dedicated, and hybrid storage

In a pooled model, tenants share tables and records carry a tenant identifier. This can simplify shared operations, but every relevant query needs a reliable tenant boundary.

A dedicated database per tenant provides a clearer storage boundary and can simplify customer-specific restoration. It also adds work for provisioning, migrations, monitoring, and connection management.

A hybrid approach combines shared infrastructure with dedicated resources for selected customers. Choose it when requirements justify the extra operational complexity rather than treating it as the automatic next step.

## Enforce isolation throughout the application

Resolve tenant membership from the authenticated user's permissions. A tenant identifier supplied in a request is not evidence that the caller can access that tenant. Apply authorization to reads, updates, exports, file downloads, and background jobs. Include tenant context in cache keys and queued tasks so shared infrastructure does not mix customer information.

## Plan for growth and recovery

Measure resource use by tenant and set appropriate limits so one customer's workload does not overwhelm everyone else. Test database migrations, permission checks, and restoration procedures before relying on them. The architecture should support how the business will operate and recover its service, as well as how it stores data.`,
  "ai-in-enterprise-separating-signal-from-noise": `## Begin with a specific business task

An AI proposal is easier to evaluate when it starts with a workflow. Drafting a response to a customer, locating information in approved documents, and suggesting categories for incoming requests are different problems. Each needs its own success criteria, access rules, and human review process.

Document how the task is completed today. Measure the time involved, common mistakes, and what happens when a result is wrong. This creates a baseline against which a pilot can be assessed.

## Compare AI with simpler approaches

A form validation rule, database query, or conventional search feature may solve a structured problem more predictably. Consider an AI assistant when understanding varied language or producing a draft offers a useful advantage. Include integration, evaluation, support, and review effort when comparing the options.

## Evaluate with representative examples

Build a small evaluation set from information the organization is authorized to use. Include ordinary requests, incomplete inputs, and difficult cases. Check factual accuracy, usefulness, and whether the system declines tasks it cannot complete reliably. A persuasive answer is not necessarily a correct one.

Measure outcomes such as review time, correction rate, and successful task completion. If reviewers spend more effort repairing outputs than they save, change the workflow or stop the pilot.

## Keep access and decisions under control

Give the assistant access only to information the current user is allowed to see. Review data handling and retention arrangements before connecting business records to a provider. Avoid sending information that is unnecessary for the task.

Start with suggestions that a person can review before they are sent or acted upon. Define escalation paths, monitor failures, and keep a usable fallback. Expand the rollout only when observed results and operating costs support the decision.`,
};
