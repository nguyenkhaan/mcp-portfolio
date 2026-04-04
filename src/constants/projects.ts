import type { Project } from "@/types/project";

export type { Project };

export const projects: Project[] = [
  {
    id: "serverless-api",
    title: "Serverless REST API with AWS Lambda",
    description:
      "Built a scalable serverless API using AWS Lambda, API Gateway, and DynamoDB with automated CI/CD pipeline.",
    techStack: [
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "Python",
      "Docker",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com",
    liveUrl: "https://api.example.com",
    problem:
      "The legacy monolithic API was becoming difficult to scale and maintain. Response times were degrading under high load, and deployment cycles were taking too long. We needed a solution that could auto-scale, reduce operational costs, and improve deployment frequency.",
    architecture:
      "Microservices architecture using AWS Lambda functions behind API Gateway. Each endpoint is an independent Lambda function with its own DynamoDB table for data persistence. CloudWatch for monitoring and alerting, S3 for static asset storage, and CloudFront for CDN.",
    keyDecisions: [
      "Chose Lambda over EC2 for automatic scaling and reduced operational overhead",
      "Implemented DynamoDB single-table design for cost optimization and performance",
      "Used Docker containers for Lambda to ensure consistency across environments",
      "Implemented API Gateway request validation to reduce Lambda invocations",
    ],
    challenges: [
      {
        challenge: "Cold start latency affecting API response times",
        solution:
          "Implemented provisioned concurrency for critical endpoints and optimized function initialization code. Reduced cold starts by 60%.",
      },
      {
        challenge:
          "Managing environment-specific configurations across multiple Lambda functions",
        solution:
          "Centralized configuration in AWS Systems Manager Parameter Store with automatic injection during deployment.",
      },
      {
        challenge: "Monitoring and debugging distributed serverless functions",
        solution:
          "Implemented structured logging with CloudWatch Logs Insights and AWS X-Ray for distributed tracing.",
      },
    ],
    outcome:
      "Reduced infrastructure costs by 45%, improved API response time from 800ms to 200ms (p95), and increased deployment frequency from weekly to daily. The system now auto-scales to handle 10,000+ requests per minute.",
  },
  {
    id: "ci-cd-pipeline",
    title: "Multi-Environment CI/CD Pipeline",
    description:
      "Designed and implemented a fully automated CI/CD pipeline for microservices deployment across dev, staging, and production environments.",
    techStack: [
      "AWS CodePipeline",
      "Docker",
      "ECS",
      "Terraform",
      "Jenkins",
      "Python",
    ],
    githubUrl: "https://github.com",
    problem:
      "Manual deployments were error-prone and time-consuming, taking up to 4 hours per release. There was no consistency between environments, leading to 'works on my machine' issues. Rollbacks were difficult and often required manual intervention.",
    architecture:
      "GitHub webhooks trigger Jenkins pipelines that build Docker images, run automated tests, and push to ECR. AWS CodePipeline orchestrates deployment to ECS clusters across multiple environments. Terraform manages infrastructure as code with state stored in S3 and locking via DynamoDB.",
    keyDecisions: [
      "Adopted blue-green deployment strategy to enable zero-downtime releases",
      "Used Terraform for infrastructure as code to ensure environment parity",
      "Implemented automated rollback triggers based on CloudWatch metrics",
      "Created separate AWS accounts for each environment following best practices",
    ],
    challenges: [
      {
        challenge:
          "Ensuring environment parity between dev, staging, and production",
        solution:
          "Created parameterized Terraform modules that use the same code base with environment-specific variable files.",
      },
      {
        challenge:
          "Managing secrets and sensitive configuration across environments",
        solution:
          "Integrated AWS Secrets Manager with automatic rotation and environment-specific access policies via IAM roles.",
      },
      {
        challenge: "Slow build times affecting developer productivity",
        solution:
          "Implemented Docker layer caching and parallel test execution, reducing build time from 25 minutes to 8 minutes.",
      },
    ],
    outcome:
      "Reduced deployment time from 4 hours to 15 minutes. Increased deployment frequency from bi-weekly to multiple times per day. Zero production incidents caused by deployment issues in the last 6 months. Developer satisfaction improved significantly.",
  },
  {
    id: "data-pipeline",
    title: "Real-time Data Processing Pipeline",
    description:
      "Built a real-time ETL pipeline to process and analyze streaming data from multiple sources using AWS services.",
    techStack: [
      "AWS Kinesis",
      "Lambda",
      "S3",
      "Glue",
      "Athena",
      "Python",
      "SQL",
    ],
    githubUrl: "https://github.com",
    problem:
      "Business stakeholders needed real-time insights from user activity data, but the existing batch processing system had a 24-hour delay. The system couldn't scale to handle peak traffic of 50,000 events per second, and data quality issues were frequent.",
    architecture:
      "Kinesis Data Streams ingests events from multiple sources. Lambda functions process and enrich data in real-time, then write to S3 in Parquet format. AWS Glue catalogs the data and Athena enables SQL queries. QuickSight provides visualization dashboards.",
    keyDecisions: [
      "Used Kinesis over Kafka for managed service benefits and AWS ecosystem integration",
      "Implemented Parquet columnar storage format for 70% reduction in storage costs",
      "Chose Lambda for stream processing to avoid managing EMR clusters",
      "Implemented data validation and dead letter queues for error handling",
    ],
    challenges: [
      {
        challenge:
          "Handling duplicate events and ensuring exactly-once processing",
        solution:
          "Implemented idempotency keys and DynamoDB-based deduplication with TTL for automatic cleanup.",
      },
      {
        challenge:
          "Managing schema evolution without breaking downstream consumers",
        solution:
          "Implemented schema versioning in Glue Data Catalog with backward compatibility checks in the pipeline.",
      },
      {
        challenge:
          "Optimizing costs while maintaining performance during traffic spikes",
        solution:
          "Implemented adaptive batch sizing in Lambda and S3 Intelligent Tiering for automatic cost optimization.",
      },
    ],
    outcome:
      "Reduced data latency from 24 hours to under 1 minute. Successfully processing 50,000+ events per second during peak times. Achieved 99.9% data accuracy with automated quality checks. Saved $30K annually in storage costs through format optimization.",
  },
  {
    id: "monitoring-system",
    title: "Cloud Infrastructure Monitoring System",
    description:
      "Developed a comprehensive monitoring and alerting system for cloud infrastructure with custom dashboards and automated incident response.",
    techStack: [
      "CloudWatch",
      "Lambda",
      "SNS",
      "Python",
      "Grafana",
      "Prometheus",
    ],
    githubUrl: "https://github.com",
    problem:
      "The team was experiencing production incidents without early warning. There was no centralized view of system health, and manual investigation of issues was taking hours. Alert fatigue from noisy, non-actionable notifications was a major problem.",
    architecture:
      "CloudWatch collects metrics from all AWS services. Custom Lambda functions aggregate and analyze metrics to detect anomalies. SNS sends alerts to PagerDuty and Slack. Grafana provides unified dashboards pulling data from CloudWatch and Prometheus.",
    keyDecisions: [
      "Implemented composite alarms to reduce alert noise by 80%",
      "Created custom CloudWatch metrics for business-critical KPIs",
      "Used Lambda for automated remediation of common issues (e.g., auto-scaling, service restarts)",
      "Established SLIs/SLOs for critical services to drive monitoring strategy",
    ],
    challenges: [
      {
        challenge: "Alert fatigue from too many false positives",
        solution:
          "Implemented dynamic thresholds using CloudWatch anomaly detection and composite alarms that require multiple conditions.",
      },
      {
        challenge: "Correlating metrics across distributed microservices",
        solution:
          "Implemented distributed tracing with AWS X-Ray and created correlation IDs that flow through the entire request chain.",
      },
      {
        challenge: "High costs from excessive CloudWatch metric storage",
        solution:
          "Implemented metric filtering and aggregation, reducing costs by 60% while maintaining visibility into critical metrics.",
      },
    ],
    outcome:
      "Reduced mean time to detection (MTTD) from 45 minutes to 3 minutes. Automated resolution of 40% of common incidents. Decreased alert volume by 80% while improving alert quality. Zero critical incidents missed in the last 8 months.",
  },
];
