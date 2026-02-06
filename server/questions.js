// 100 hardcoded questions for Atlan CSM Academy
// 20 Beginner | 30 Intermediate | 50 Advanced
// All options are balanced in length to prevent guessing by verbosity

export const questions = {
  beginner: [
    {
      question: "What is a data warehouse primarily designed for?",
      options: [
        "Processing real-time transactions and operational workloads",
        "Storing and querying structured data for analytics",
        "Managing unstructured files like images and video",
        "Orchestrating machine learning training pipelines"
      ],
      correct_answer: "Storing and querying structured data for analytics",
      explanation: "A data warehouse is optimized for analytical workloads — it stores structured, historical data to support complex queries, reporting, and business intelligence.",
      topic: "Data Warehousing"
    },
    {
      question: "Which of the following best describes a data lake?",
      options: [
        "A structured repository optimized for fast SQL joins",
        "A real-time messaging queue for event-driven systems",
        "A centralized store for raw data in its native format",
        "A curated collection of executive-ready dashboards"
      ],
      correct_answer: "A centralized store for raw data in its native format",
      explanation: "A data lake stores raw data in its native format (structured, semi-structured, or unstructured), allowing flexibility in how data is later processed and analyzed.",
      topic: "Data Warehousing"
    },
    {
      question: "What is a data lakehouse?",
      options: [
        "A legacy data lake scheduled for deprecation",
        "A cloud-based backup and disaster recovery system",
        "A hybrid combining data lake flexibility with warehouse features",
        "A standalone visualization platform for lake data"
      ],
      correct_answer: "A hybrid combining data lake flexibility with warehouse features",
      explanation: "A data lakehouse combines the low-cost, flexible storage of a data lake with the structured querying and ACID transaction support of a data warehouse.",
      topic: "Data Warehousing"
    },
    {
      question: "In the medallion architecture, what does the 'bronze' layer contain?",
      options: [
        "Cleaned, validated records ready for reporting",
        "Aggregated business metrics organized by domain",
        "Raw, unprocessed data as ingested from sources",
        "Curated machine learning feature store outputs"
      ],
      correct_answer: "Raw, unprocessed data as ingested from sources",
      explanation: "The bronze/raw layer stores data exactly as it arrives from source systems with no transformations, preserving the original data for auditability and reprocessing.",
      topic: "Warehouse Layers"
    },
    {
      question: "What is the purpose of the 'gold' layer in a data warehouse?",
      options: [
        "To store raw data backups in compressed format",
        "To hold business-ready data optimized for consumption",
        "To archive outdated records for compliance retention",
        "To stage experimental ETL pipeline test outputs"
      ],
      correct_answer: "To hold business-ready data optimized for consumption",
      explanation: "The gold layer contains curated, aggregated, and business-ready data optimized for dashboards, reports, and analytics by end users.",
      topic: "Warehouse Layers"
    },
    {
      question: "Which of the following is a Business Intelligence (BI) tool?",
      options: [
        "Apache Kafka for distributed event streaming",
        "Terraform for infrastructure as code management",
        "Tableau for data visualization and analytics",
        "Docker for application container orchestration"
      ],
      correct_answer: "Tableau for data visualization and analytics",
      explanation: "Tableau is a leading BI tool for data visualization and business analytics. Kafka is for streaming, Terraform for infrastructure, and Docker for containerization.",
      topic: "BI Tools"
    },
    {
      question: "What is the primary function of a BI tool?",
      options: [
        "Building and deploying production ML model pipelines",
        "Transforming raw data into visual insights and reports",
        "Managing database schema migrations across environments",
        "Orchestrating complex multi-step data workflows"
      ],
      correct_answer: "Transforming raw data into visual insights and reports",
      explanation: "BI tools help users create visualizations, dashboards, and reports from data, enabling non-technical stakeholders to derive insights and make data-driven decisions.",
      topic: "BI Tools"
    },
    {
      question: "What does ETL stand for?",
      options: [
        "Extract, Transfer, Load into target systems",
        "Extract, Transform, Load into target systems",
        "Evaluate, Transform, Launch across pipelines",
        "Export, Test, Log to monitoring dashboards"
      ],
      correct_answer: "Extract, Transform, Load into target systems",
      explanation: "ETL stands for Extract, Transform, Load — data is extracted from sources, transformed into a suitable format, and loaded into a target system like a data warehouse.",
      topic: "ETL/ELT"
    },
    {
      question: "How does ELT differ from ETL?",
      options: [
        "ELT loads raw data first, then transforms in the destination",
        "ELT skips the transformation step entirely for speed",
        "ELT only supports unstructured data lake workloads",
        "ELT is a legacy approach that ETL has fully replaced"
      ],
      correct_answer: "ELT loads raw data first, then transforms in the destination",
      explanation: "In ELT, data is loaded into the destination in raw form, and transformations happen inside the destination system, leveraging its compute power.",
      topic: "ETL/ELT"
    },
    {
      question: "What is metadata?",
      options: [
        "The primary business data stored in production databases",
        "Data that describes other data's structure and context",
        "Encrypted data used for authentication and security",
        "A specialized type of high-performance database index"
      ],
      correct_answer: "Data that describes other data's structure and context",
      explanation: "Metadata is 'data about data' — it includes column names, data types, relationships, lineage, ownership, and descriptions that help users understand and manage data assets.",
      topic: "Metadata"
    },
    {
      question: "Why is metadata important in a data organization?",
      options: [
        "It directly accelerates database query execution speed",
        "It helps users discover, understand, and trust data",
        "It removes the need for any governance framework",
        "It fully replaces traditional documentation practices"
      ],
      correct_answer: "It helps users discover, understand, and trust data",
      explanation: "Metadata enables data discovery, understanding context, assessing quality, and building trust. Without it, data consumers struggle to find and correctly use available data.",
      topic: "Metadata"
    },
    {
      question: "What is a data catalog at a high level?",
      options: [
        "A tool for writing and optimizing SQL queries",
        "An organized inventory of an organization's data assets",
        "A backup and recovery system for data warehouses",
        "A type of interactive data visualization dashboard"
      ],
      correct_answer: "An organized inventory of an organization's data assets",
      explanation: "A data catalog is a centralized inventory that helps users discover, understand, and govern data assets across an organization — like a searchable library for your data.",
      topic: "Data Catalogs"
    },
    {
      question: "Which file format is columnar and optimized for analytical queries?",
      options: [
        "CSV with comma-delimited rows and columns",
        "JSON with nested key-value pair structures",
        "Parquet with columnar storage and compression",
        "XML with hierarchical tag-based markup syntax"
      ],
      correct_answer: "Parquet with columnar storage and compression",
      explanation: "Parquet is a columnar storage format optimized for analytical workloads, enabling efficient compression and faster query performance compared to row-based formats.",
      topic: "Data Formats"
    },
    {
      question: "What is a key advantage of CSV files?",
      options: [
        "They natively support complex nested data structures",
        "They are human-readable and universally supported",
        "They provide the best compression ratios available",
        "They enforce strict data type validation rules"
      ],
      correct_answer: "They are human-readable and universally supported",
      explanation: "CSV files are simple, human-readable, and supported by virtually every data tool. However, they lack schema enforcement and efficient compression.",
      topic: "Data Formats"
    },
    {
      question: "Which data format natively supports nested and hierarchical structures?",
      options: [
        "CSV with flat row-and-column structure",
        "Parquet with columnar storage organization",
        "JSON with nested objects and array support",
        "TSV with tab-separated value formatting"
      ],
      correct_answer: "JSON with nested objects and array support",
      explanation: "JSON natively supports nested objects and arrays, making it ideal for semi-structured data like API responses and configuration files.",
      topic: "Data Formats"
    },
    {
      question: "Which of the following is NOT a BI tool?",
      options: [
        "Power BI for Microsoft analytics ecosystem",
        "Looker for Google Cloud-based analytics",
        "dbt for SQL-based data transformation work",
        "Tableau for interactive data visualizations"
      ],
      correct_answer: "dbt for SQL-based data transformation work",
      explanation: "dbt (data build tool) is a transformation tool for analytics engineers to transform data in the warehouse. Power BI, Looker, and Tableau are all BI/visualization tools.",
      topic: "BI Tools"
    },
    {
      question: "What does the 'silver' layer in the medallion architecture typically contain?",
      options: [
        "Raw, unprocessed data straight from source systems",
        "Cleaned, validated, and deduplicated intermediate data",
        "Final business-ready aggregations and summary tables",
        "Archived historical data for long-term compliance storage"
      ],
      correct_answer: "Cleaned, validated, and deduplicated intermediate data",
      explanation: "The silver layer contains data that has been cleaned, validated, and deduplicated from the bronze layer, but is not yet aggregated into business-specific models.",
      topic: "Warehouse Layers"
    },
    {
      question: "What type of data does a data warehouse primarily store?",
      options: [
        "Unstructured media like images, audio, and video",
        "Structured, historical data optimized for analysis queries",
        "Real-time streaming data from IoT device sensors",
        "Application source code and deployment configuration"
      ],
      correct_answer: "Structured, historical data optimized for analysis queries",
      explanation: "Data warehouses store structured data in a schema-on-write model, optimized for historical analysis and complex analytical queries.",
      topic: "Data Warehousing"
    },
    {
      question: "In ETL, which step happens first?",
      options: [
        "Load data into the target destination system",
        "Transform data into the required output format",
        "Extract data from the various source systems",
        "Validate data against defined quality rule checks"
      ],
      correct_answer: "Extract data from the various source systems",
      explanation: "In ETL, the first step is Extract — pulling data from various source systems before it is transformed and loaded into the target system.",
      topic: "ETL/ELT"
    },
    {
      question: "Which of the following best describes technical metadata?",
      options: [
        "Business definitions, glossary terms, and ownership policies",
        "Data types, column names, table schemas, and storage details",
        "User access logs, audit trails, and session recordings",
        "Dashboard usage statistics and report view frequency"
      ],
      correct_answer: "Data types, column names, table schemas, and storage details",
      explanation: "Technical metadata describes structural and technical properties of data assets — column types, schemas, formats, storage locations, and other system-level details.",
      topic: "Metadata"
    }
  ],

  intermediate: [
    {
      question: "Why do organizations create a gold/curated layer in their data warehouse?",
      options: [
        "To reduce cloud storage costs through aggressive compression",
        "To provide trusted, pre-aggregated data for business decisions",
        "To satisfy data retention regulations and audit requirements",
        "To store all raw source system data in one central location"
      ],
      correct_answer: "To provide trusted, pre-aggregated data for business decisions",
      explanation: "The gold layer serves business users with clean, aggregated, and trusted data models optimized for their specific use cases, reducing the need for complex data preparation.",
      topic: "Data Warehousing"
    },
    {
      question: "What is data governance?",
      options: [
        "The process of scheduling regular database backup jobs",
        "A framework of policies and standards for managing data assets",
        "A specific tool for encrypting data at rest and in transit",
        "The practice of migrating on-premises data to the cloud"
      ],
      correct_answer: "A framework of policies and standards for managing data assets",
      explanation: "Data governance encompasses policies, roles, standards, and processes that ensure data is managed as a valuable asset — covering quality, security, privacy, and compliance.",
      topic: "Data Governance"
    },
    {
      question: "What is the primary role of a data engineer?",
      options: [
        "Creating dashboards and visual reports for stakeholders",
        "Building and maintaining data pipelines and infrastructure",
        "Defining strategic business KPIs and success metrics",
        "Managing vendor contracts and tool procurement decisions"
      ],
      correct_answer: "Building and maintaining data pipelines and infrastructure",
      explanation: "Data engineers design, build, and maintain the infrastructure and pipelines that move, transform, and store data — making it available and reliable for analysts and consumers.",
      topic: "Data Personas"
    },
    {
      question: "What distinguishes an analytics engineer from a data engineer?",
      options: [
        "Analytics engineers focus on transforming data into analytics-ready models",
        "Analytics engineers manage cloud infrastructure and networking resources",
        "Analytics engineers primarily write Python for production ML systems",
        "Analytics engineers and data engineers perform the exact same role"
      ],
      correct_answer: "Analytics engineers focus on transforming data into analytics-ready models",
      explanation: "Analytics engineers sit between data engineers and analysts, focusing on transforming raw data into clean, tested, documented models (often using dbt) that analysts can easily consume.",
      topic: "Data Personas"
    },
    {
      question: "Which data quality dimension measures whether all expected data is present?",
      options: [
        "Accuracy — correctness of values against real entities",
        "Completeness — presence of all expected data records",
        "Freshness — recency of the last data update or refresh",
        "Consistency — agreement of values across different systems"
      ],
      correct_answer: "Completeness — presence of all expected data records",
      explanation: "Completeness measures whether all expected data is present — checking for missing values, null fields, or gaps that could affect analysis and decision-making.",
      topic: "Data Quality"
    },
    {
      question: "What is data lineage?",
      options: [
        "A method for encrypting sensitive data at rest in storage",
        "The tracking of data's origin, movement, and transformations",
        "A technique for compressing datasets to reduce storage costs",
        "The process of archiving old data to cold storage tiers"
      ],
      correct_answer: "The tracking of data's origin, movement, and transformations",
      explanation: "Data lineage traces the journey of data from source to destination, showing every transformation and system it passes through — critical for debugging, compliance, and impact analysis.",
      topic: "Data Lineage"
    },
    {
      question: "In the modern data stack, what role does an orchestration tool serve?",
      options: [
        "Visualizing data trends in interactive dashboard layouts",
        "Scheduling, monitoring, and managing data pipeline execution",
        "Storing raw data files in distributed cloud storage systems",
        "Providing a search interface for discovering data assets"
      ],
      correct_answer: "Scheduling, monitoring, and managing data pipeline execution",
      explanation: "Orchestration tools like Airflow, Dagster, or Prefect coordinate when and how pipelines run, manage task dependencies, handle retries, and provide monitoring.",
      topic: "Modern Data Stack"
    },
    {
      question: "What is the key conceptual difference between data mesh and data fabric?",
      options: [
        "Data mesh is for startups only; data fabric is for enterprises",
        "Data mesh is domain-driven and decentralized; data fabric is technology-driven",
        "Data mesh requires SQL databases; data fabric requires NoSQL databases",
        "Data mesh and data fabric are identical concepts with different names"
      ],
      correct_answer: "Data mesh is domain-driven and decentralized; data fabric is technology-driven",
      explanation: "Data mesh is an organizational approach that decentralizes ownership to domain teams. Data fabric is a technology architecture using metadata and AI to automate integration.",
      topic: "Data Architecture"
    },
    {
      question: "What does a Chief Data Officer (CDO) typically focus on?",
      options: [
        "Writing complex SQL queries and building operational dashboards",
        "Strategic data management, governance, and data as a business asset",
        "Managing the company's physical IT infrastructure and networking",
        "Developing and deploying advanced machine learning algorithms"
      ],
      correct_answer: "Strategic data management, governance, and data as a business asset",
      explanation: "A CDO is a senior executive responsible for data strategy, governance, and ensuring data is leveraged as a strategic business asset across the enterprise.",
      topic: "Data Personas"
    },
    {
      question: "Which data quality dimension measures whether values correctly represent real-world entities?",
      options: [
        "Freshness — timeliness of the most recent data update",
        "Completeness — presence of all required data fields",
        "Accuracy — correctness of values against the real world",
        "Uniqueness — absence of duplicate records in datasets"
      ],
      correct_answer: "Accuracy — correctness of values against the real world",
      explanation: "Accuracy measures how correctly data values represent the real-world entities they describe — for example, whether a customer's address is their actual current address.",
      topic: "Data Quality"
    },
    {
      question: "What is the 'freshness' dimension of data quality?",
      options: [
        "Whether all data values are correctly spelled and formatted",
        "How recently the data was updated or refreshed last",
        "Whether data is stored in the most efficient file format",
        "The total number of duplicate records found in a dataset"
      ],
      correct_answer: "How recently the data was updated or refreshed last",
      explanation: "Freshness measures how current the data is. Stale data leads to outdated insights and poor decisions, making freshness critical for operational analytics.",
      topic: "Data Quality"
    },
    {
      question: "Which tool is an example of a data ingestion platform?",
      options: [
        "Tableau for interactive data visualization and reporting",
        "Fivetran for automated data extraction and loading",
        "dbt for SQL-based data transformation inside warehouses",
        "Looker for embedded analytics and business intelligence"
      ],
      correct_answer: "Fivetran for automated data extraction and loading",
      explanation: "Fivetran is a data ingestion platform that extracts data from sources and loads it into warehouses. dbt is for transformation, Tableau and Looker are BI tools.",
      topic: "Modern Data Stack"
    },
    {
      question: "What is dbt primarily used for in the modern data stack?",
      options: [
        "Ingesting data from external source systems into storage",
        "Transforming data using SQL models inside the warehouse",
        "Visualizing data on dashboards for business stakeholders",
        "Provisioning and managing cloud data warehouse infrastructure"
      ],
      correct_answer: "Transforming data using SQL models inside the warehouse",
      explanation: "dbt enables analytics engineers to transform data inside the warehouse using SQL, with features for testing, documentation, and version control of transformation logic.",
      topic: "Modern Data Stack"
    },
    {
      question: "What does a data analyst primarily do?",
      options: [
        "Build and maintain the organization's data infrastructure",
        "Analyze data to generate insights and support decisions",
        "Set enterprise-wide data governance policies and standards",
        "Develop and deploy production machine learning model systems"
      ],
      correct_answer: "Analyze data to generate insights and support decisions",
      explanation: "Data analysts query and analyze data to answer business questions, create visualizations and reports, and communicate insights to stakeholders for decision-making.",
      topic: "Data Personas"
    },
    {
      question: "Why is data lineage important for regulatory compliance?",
      options: [
        "It directly speeds up analytical database query performance",
        "It proves data origin and transformations for audit trails",
        "It automatically encrypts all sensitive data in pipelines",
        "It significantly reduces overall data cloud storage costs"
      ],
      correct_answer: "It proves data origin and transformations for audit trails",
      explanation: "Regulators require organizations to demonstrate how data flows through systems and what transformations are applied. Lineage provides this audit trail.",
      topic: "Data Lineage"
    },
    {
      question: "Which component of the modern data stack handles storage?",
      options: [
        "Airflow for workflow orchestration and scheduling tasks",
        "Snowflake for cloud data warehousing and compute power",
        "Fivetran for automated data ingestion from source systems",
        "dbt for SQL-based transformation inside data warehouses"
      ],
      correct_answer: "Snowflake for cloud data warehousing and compute power",
      explanation: "Snowflake is a cloud data platform that handles storage and compute. Airflow is for orchestration, Fivetran for ingestion, and dbt for transformation.",
      topic: "Modern Data Stack"
    },
    {
      question: "What is a key responsibility of a data governance lead?",
      options: [
        "Building and maintaining ETL data ingestion pipelines",
        "Defining data policies, standards, and ensuring compliance",
        "Creating executive-level dashboards and visual reports",
        "Optimizing database query performance and index tuning"
      ],
      correct_answer: "Defining data policies, standards, and ensuring compliance",
      explanation: "A governance lead establishes and enforces policies around data quality, access, privacy, and usage, working cross-functionally to ensure data is managed consistently.",
      topic: "Data Personas"
    },
    {
      question: "What is the 'consistency' dimension of data quality?",
      options: [
        "Whether the same data agrees across different systems and sources",
        "Whether data arrives within the expected time window schedule",
        "Whether all required data fields are free of null values",
        "Whether data files are stored in an efficient compressed format"
      ],
      correct_answer: "Whether the same data agrees across different systems and sources",
      explanation: "Consistency measures whether the same data is represented the same way across different systems, tables, or reports — inconsistency undermines trust and creates conflicting analyses.",
      topic: "Data Quality"
    },
    {
      question: "In a data mesh architecture, who owns the data?",
      options: [
        "A centralized data engineering team manages all data assets",
        "The IT department exclusively controls all data ownership",
        "Individual domain teams own and manage their own data products",
        "The Chief Data Officer personally owns every organizational dataset"
      ],
      correct_answer: "Individual domain teams own and manage their own data products",
      explanation: "Data mesh decentralizes data ownership to the teams closest to the data. Each domain team is responsible for producing, managing, and sharing their own data as products.",
      topic: "Data Architecture"
    },
    {
      question: "What is the primary purpose of a data transformation layer?",
      options: [
        "To extract raw data directly from external source systems",
        "To clean, reshape, and model data into analysis-ready formats",
        "To visualize transformed data on interactive dashboard views",
        "To create and store versioned backup copies of all data"
      ],
      correct_answer: "To clean, reshape, and model data into analysis-ready formats",
      explanation: "The transformation layer converts raw data into structured, clean, analysis-ready formats through filtering, joining, aggregating, and applying business logic.",
      topic: "Modern Data Stack"
    },
    {
      question: "What makes a 'data product' in a data mesh architecture?",
      options: [
        "Any database table that exists inside a data warehouse",
        "A dataset that is discoverable, trustworthy, and self-describing",
        "A machine learning model that is deployed to production servers",
        "A dashboard visualization created by a business intelligence tool"
      ],
      correct_answer: "A dataset that is discoverable, trustworthy, and self-describing",
      explanation: "In data mesh, a data product must be discoverable, addressable, trustworthy, self-describing, interoperable, and secure — treating data as a proper product.",
      topic: "Data Architecture"
    },
    {
      question: "Which data quality dimension checks for duplicate records?",
      options: [
        "Accuracy — verifying correctness against source of truth",
        "Completeness — ensuring all expected records are present",
        "Uniqueness — confirming no entity is recorded more than once",
        "Validity — checking values conform to expected rule formats"
      ],
      correct_answer: "Uniqueness — confirming no entity is recorded more than once",
      explanation: "Uniqueness ensures no entity is recorded more than once. Duplicate records inflate metrics and lead to incorrect analysis.",
      topic: "Data Quality"
    },
    {
      question: "What does Apache Airflow do in the data ecosystem?",
      options: [
        "Stores data in an optimized columnar storage file format",
        "Orchestrates and schedules complex data workflow pipelines",
        "Provides real-time data streaming and event processing",
        "Visualizes data in interactive analytical dashboard views"
      ],
      correct_answer: "Orchestrates and schedules complex data workflow pipelines",
      explanation: "Apache Airflow is an open-source platform that programmatically schedules and monitors data workflows (DAGs), managing dependencies and retries.",
      topic: "Modern Data Stack"
    },
    {
      question: "Why is impact analysis an important use case for data lineage?",
      options: [
        "It helps compress and optimize data storage more efficiently",
        "It shows which downstream assets break if a source changes",
        "It automatically fixes data quality issues without intervention",
        "It handles migrating data between different cloud providers"
      ],
      correct_answer: "It shows which downstream assets break if a source changes",
      explanation: "Impact analysis uses lineage to understand what would break if upstream data changes — helping teams assess risk before modifying schemas, pipelines, or sources.",
      topic: "Data Lineage"
    },
    {
      question: "What is 'schema-on-read' vs 'schema-on-write'?",
      options: [
        "Schema-on-read applies structure at query time; schema-on-write enforces it at storage time",
        "Schema-on-read is always faster than schema-on-write for all workloads",
        "Schema-on-write is exclusively used in data lakes for flexible storage",
        "Schema-on-read and schema-on-write are identical approaches with different labels"
      ],
      correct_answer: "Schema-on-read applies structure at query time; schema-on-write enforces it at storage time",
      explanation: "Data lakes typically use schema-on-read (flexibility at query time), while warehouses use schema-on-write (data must conform to a schema before storage).",
      topic: "Data Architecture"
    },
    {
      question: "What is the 'validity' dimension of data quality?",
      options: [
        "Whether data is properly encrypted using approved protocols",
        "Whether data conforms to defined rules, formats, and constraints",
        "Whether data is regularly backed up to disaster recovery sites",
        "Whether data services are available around the clock reliably"
      ],
      correct_answer: "Whether data conforms to defined rules, formats, and constraints",
      explanation: "Validity checks whether data values conform to expected formats, ranges, and business rules — for example, an email field containing a properly formatted address.",
      topic: "Data Quality"
    },
    {
      question: "Which persona is most likely to define business KPIs and metrics?",
      options: [
        "Data engineers who build and maintain pipeline infrastructure",
        "Data analysts or analytics engineers working with stakeholders",
        "Database administrators who manage server configurations",
        "Site reliability engineers who monitor system uptime health"
      ],
      correct_answer: "Data analysts or analytics engineers working with stakeholders",
      explanation: "Data analysts and analytics engineers work closely with business stakeholders to define, calculate, and maintain KPIs and metrics that drive organizational decisions.",
      topic: "Data Personas"
    },
    {
      question: "What is a data pipeline?",
      options: [
        "A physical network cable connecting enterprise data centers",
        "An automated sequence that moves and processes data end-to-end",
        "A specialized type of database index for faster query lookups",
        "A dashboard visualization showing data flow across the company"
      ],
      correct_answer: "An automated sequence that moves and processes data end-to-end",
      explanation: "A data pipeline is an automated set of processes that extracts data from sources, transforms it as needed, and loads it into a destination for analysis or storage.",
      topic: "Modern Data Stack"
    },
    {
      question: "What does 'data democratization' mean?",
      options: [
        "Making all organizational data publicly accessible on the internet",
        "Enabling all employees to access and use data for decisions",
        "Holding company-wide votes on which data sources to collect",
        "Distributing data storage evenly across all physical databases"
      ],
      correct_answer: "Enabling all employees to access and use data for decisions",
      explanation: "Data democratization aims to make data accessible to everyone in an organization, not just technical teams, so all employees can make data-driven decisions.",
      topic: "Data Governance"
    }
  ],

  advanced: [
    {
      question: "How does a data catalog support a data governance program?",
      options: [
        "By completely replacing the need for governance policies",
        "By centralizing discovery, documentation, lineage, and policy enforcement",
        "By automatically resolving all data quality issues it detects",
        "By migrating data assets to region-compliant cloud storage"
      ],
      correct_answer: "By centralizing discovery, documentation, lineage, and policy enforcement",
      explanation: "A data catalog is the operational backbone of governance — it centralizes metadata, enables policy enforcement, tracks lineage, and gives teams visibility into data assets.",
      topic: "Data Catalogs & Governance"
    },
    {
      question: "What is 'active metadata' and why does it matter?",
      options: [
        "Metadata that is manually reviewed by stewards on a quarterly cycle",
        "Metadata continuously collected and used to automate actions in real time",
        "Metadata stored in currently active database tables versus archived ones",
        "A marketing term for cloud-hosted metadata storage platform services"
      ],
      correct_answer: "Metadata continuously collected and used to automate actions in real time",
      explanation: "Active metadata goes beyond passive documentation — it's continuously harvested, analyzed, and triggers automated actions like alerting on quality issues or suggesting owners.",
      topic: "Active Metadata"
    },
    {
      question: "What is a data contract?",
      options: [
        "A legal agreement between a company and its cloud infrastructure provider",
        "A formal agreement defining schema, quality, and SLAs between data teams",
        "A software license governing the commercial use of data tools",
        "An encryption protocol ensuring secure data transmission between systems"
      ],
      correct_answer: "A formal agreement defining schema, quality, and SLAs between data teams",
      explanation: "Data contracts define expected schema, quality standards, freshness SLAs, and ownership responsibilities between teams that produce and consume data.",
      topic: "Data Contracts"
    },
    {
      question: "At which maturity level does an organization typically formalize data governance?",
      options: [
        "Level 1 — Reactive, with ad hoc and unstructured data management",
        "Level 2 — Managed, with some basic processes initially established",
        "Level 3 — Proactive, with governance frameworks and standards in place",
        "Level 5 — Optimized, with fully automated AI-driven data operations"
      ],
      correct_answer: "Level 3 — Proactive, with governance frameworks and standards in place",
      explanation: "Organizations typically formalize governance at the proactive stage, establishing frameworks, standards, and dedicated roles. Earlier stages are reactive or have only basic processes.",
      topic: "Data Maturity"
    },
    {
      question: "How do tools in the modern data stack typically integrate with each other?",
      options: [
        "Through dedicated physical network connections between servers",
        "Via APIs, metadata sharing, and native connectors between tools",
        "They operate independently with no integration capabilities",
        "Through a single monolithic platform managing all data operations"
      ],
      correct_answer: "Via APIs, metadata sharing, and native connectors between tools",
      explanation: "Modern data stack tools interoperate through APIs, webhooks, metadata exchange, and pre-built connectors — enabling a best-of-breed approach with specialized tools.",
      topic: "Modern Data Stack"
    },
    {
      question: "What is the difference between a business glossary and technical metadata?",
      options: [
        "They represent the same information presented in different formats",
        "A business glossary defines business terms; technical metadata describes system properties",
        "Technical metadata is designed for executives; glossaries are for engineers",
        "Business glossaries are deprecated practices in modern data stack architectures"
      ],
      correct_answer: "A business glossary defines business terms; technical metadata describes system properties",
      explanation: "Business glossaries provide business context (definitions, ownership, policies) while technical metadata describes system properties (schemas, types, lineage). Both are needed.",
      topic: "Metadata Management"
    },
    {
      question: "What is a major challenge of data democratization?",
      options: [
        "It makes cloud data storage prohibitively expensive overall",
        "Balancing broad access with security, privacy, and correct interpretation",
        "It requires every employee to learn advanced Python programming",
        "It completely eliminates the need for specialized data engineers"
      ],
      correct_answer: "Balancing broad access with security, privacy, and correct interpretation",
      explanation: "The core challenge is providing access while maintaining security, compliance, and data literacy. Without proper governance, democratization can lead to misuse and incorrect conclusions.",
      topic: "Data Democratization"
    },
    {
      question: "Which regulation requires 'right to be forgotten' for EU citizens' data?",
      options: [
        "CCPA — California Consumer Privacy Act for California residents",
        "HIPAA — Health Insurance Portability and Accountability Act rules",
        "GDPR — General Data Protection Regulation for EU/EEA residents",
        "SOX — Sarbanes-Oxley Act for financial reporting and auditing"
      ],
      correct_answer: "GDPR — General Data Protection Regulation for EU/EEA residents",
      explanation: "GDPR includes the right to erasure ('right to be forgotten'), requiring organizations to delete personal data of EU citizens upon valid request.",
      topic: "Compliance"
    },
    {
      question: "How can a CSM help customers drive adoption of a data catalog?",
      options: [
        "By writing all SQL queries and reports for the customer directly",
        "By identifying champions, showing quick wins, and aligning with business outcomes",
        "By managing and provisioning the customer's cloud infrastructure",
        "By replacing the customer's existing data engineering team entirely"
      ],
      correct_answer: "By identifying champions, showing quick wins, and aligning with business outcomes",
      explanation: "Effective CSMs drive adoption by finding champions, showing ROI through quick wins, tying the tool to business outcomes, and enabling users through training.",
      topic: "CSM Strategy"
    },
    {
      question: "What is the purpose of a data classification framework in governance?",
      options: [
        "To sort all data records alphabetically in every database",
        "To categorize data by sensitivity for appropriate access controls",
        "To organize data assets purely by their file size on disk",
        "To determine which outdated data should be permanently deleted"
      ],
      correct_answer: "To categorize data by sensitivity for appropriate access controls",
      explanation: "Data classification categorizes data (public, internal, confidential, restricted) so organizations can apply the right security controls and compliance requirements to each category.",
      topic: "Data Governance"
    },
    {
      question: "What characterizes an organization at the 'Optimized' maturity level?",
      options: [
        "Data is managed reactively with no formal established processes",
        "Basic dashboards exist but data quality remains highly inconsistent",
        "Data management is fully automated, continuously improving, and AI-driven",
        "A data catalog was purchased but has not yet been implemented"
      ],
      correct_answer: "Data management is fully automated, continuously improving, and AI-driven",
      explanation: "At the optimized level, data management is fully automated, proactively monitored, and continuously improved through AI — data is treated as a core strategic asset.",
      topic: "Data Maturity"
    },
    {
      question: "What is 'column-level lineage' and why is it valuable?",
      options: [
        "Tracking data movements only at the database table level",
        "Tracing origin and transformation of individual columns precisely",
        "A method for organizing table columns in alphabetical order",
        "A database indexing technique for accelerating column lookups"
      ],
      correct_answer: "Tracing origin and transformation of individual columns precisely",
      explanation: "Column-level lineage tracks how individual columns are derived, transformed, and used — providing much more precise impact analysis than table-level lineage.",
      topic: "Data Lineage"
    },
    {
      question: "How does CCPA differ from GDPR in scope?",
      options: [
        "CCPA applies to all global data; GDPR only applies to EU datasets",
        "CCPA focuses on California consumers; GDPR covers EU/EEA residents broadly",
        "CCPA and GDPR are identical regulations enforced in different regions",
        "CCPA is strictly more restrictive than GDPR in every single aspect"
      ],
      correct_answer: "CCPA focuses on California consumers; GDPR covers EU/EEA residents broadly",
      explanation: "CCPA protects California consumers' data rights (opt-out, right to know/delete), while GDPR provides broader protections for EU/EEA residents including consent requirements.",
      topic: "Compliance"
    },
    {
      question: "What role does active metadata play in automating data quality monitoring?",
      options: [
        "It completely replaces the need for any manual quality checks",
        "It detects anomalies, triggers alerts, and suggests remediations automatically",
        "It only records historical data quality scores in a static spreadsheet",
        "It manually notifies data stewards via scheduled weekly email reports"
      ],
      correct_answer: "It detects anomalies, triggers alerts, and suggests remediations automatically",
      explanation: "Active metadata powers automated quality monitoring by analyzing metadata patterns to detect anomalies, freshness issues, or schema changes — then triggering alerts and fixes.",
      topic: "Active Metadata"
    },
    {
      question: "What is a key benefit of implementing data contracts between teams?",
      options: [
        "Eliminating the need for any data testing or validation steps",
        "Establishing clear expectations and reducing breaking downstream changes",
        "Making all data pipelines execute significantly faster by default",
        "Reducing cloud storage costs through better data compression ratios"
      ],
      correct_answer: "Establishing clear expectations and reducing breaking downstream changes",
      explanation: "Data contracts create explicit agreements on data structure and quality, preventing unexpected breaking changes and establishing clear accountability between teams.",
      topic: "Data Contracts"
    },
    {
      question: "Why might a data catalog implementation fail at an organization?",
      options: [
        "Because the catalog software is too feature-rich and powerful",
        "Due to lacking executive sponsorship and no tie to business outcomes",
        "Because the organization simply has too much data to catalog",
        "Because modern data catalogs are inherently too easy to adopt"
      ],
      correct_answer: "Due to lacking executive sponsorship and no tie to business outcomes",
      explanation: "Catalog implementations often fail due to no executive buy-in, lack of adoption strategy, and treating it as purely technical rather than connecting it to business value.",
      topic: "Data Catalogs & Governance"
    },
    {
      question: "In a CSM context, what is 'time to value' and why does it matter?",
      options: [
        "The time it takes to process a complex data pipeline end-to-end",
        "The duration from purchase to the customer's first meaningful outcome",
        "The speed of the customer's internet connection during onboarding",
        "How long it takes to train a new machine learning model accurately"
      ],
      correct_answer: "The duration from purchase to the customer's first meaningful outcome",
      explanation: "Time to value measures how quickly a customer sees real results. Shorter time to value increases satisfaction, reduces churn risk, and accelerates expansion.",
      topic: "CSM Strategy"
    },
    {
      question: "What is the 'self-serve' principle in data mesh?",
      options: [
        "Users must build all data infrastructure completely from scratch",
        "A platform providing domain teams tools to independently manage data products",
        "Each team must hire their own dedicated data engineering resources",
        "Data consumers must write all their own ETL pipeline code"
      ],
      correct_answer: "A platform providing domain teams tools to independently manage data products",
      explanation: "Data mesh's self-serve platform provides standardized tools and services so domain teams can independently build data products without deep infrastructure expertise.",
      topic: "Data Architecture"
    },
    {
      question: "How does a data catalog enable 'data discovery'?",
      options: [
        "By running unsupervised machine learning models on all stored data",
        "By providing search, metadata browsing, lineage, and social features",
        "By automatically generating dashboards from every available dataset",
        "By encrypting all data with discoverable public encryption key pairs"
      ],
      correct_answer: "By providing search, metadata browsing, lineage, and social features",
      explanation: "Data catalogs enable discovery through intelligent search, browsable metadata, lineage maps, usage statistics, and collaborative features like ratings and comments.",
      topic: "Data Catalogs & Governance"
    },
    {
      question: "What is a 'data product' thinking mindset?",
      options: [
        "Treating all datasets as sellable commercial product offerings",
        "Applying product management principles — usability, reliability, consumer focus",
        "Only creating data assets that directly generate company revenue",
        "Building custom standalone software for each individual dataset"
      ],
      correct_answer: "Applying product management principles — usability, reliability, consumer focus",
      explanation: "Data product thinking means managing data with the same rigor as a software product — understanding consumer needs, ensuring reliability, and iterating based on feedback.",
      topic: "Data Architecture"
    },
    {
      question: "What is 'PII' in the context of data compliance?",
      options: [
        "Pipeline Integration Interface for connecting data systems together",
        "Personally Identifiable Information that can identify an individual",
        "Performance Improvement Index for measuring system optimization",
        "Public Information Infrastructure for government open data portals"
      ],
      correct_answer: "Personally Identifiable Information that can identify an individual",
      explanation: "PII includes any data that can identify a person — names, emails, SSNs, IP addresses. Proper handling of PII is central to GDPR, CCPA, and other regulations.",
      topic: "Compliance"
    },
    {
      question: "How can active metadata improve data catalog automation?",
      options: [
        "By completely replacing the data catalog with a new system",
        "By auto-populating descriptions, suggesting owners, and detecting schema changes",
        "By automatically deleting all unused data assets from the catalog",
        "By converting all cataloged data into standardized CSV file format"
      ],
      correct_answer: "By auto-populating descriptions, suggesting owners, and detecting schema changes",
      explanation: "Active metadata automates catalog curation by harvesting usage patterns, auto-suggesting descriptions and owners, detecting schema drift, and surfacing important assets.",
      topic: "Active Metadata"
    },
    {
      question: "What is 'schema drift' and why is it problematic?",
      options: [
        "When a database physically migrates to a different cloud server",
        "When schemas change unexpectedly, breaking downstream pipelines and reports",
        "When users forget their database authentication credentials periodically",
        "When data is intentionally migrated to a different cloud provider"
      ],
      correct_answer: "When schemas change unexpectedly, breaking downstream pipelines and reports",
      explanation: "Schema drift occurs when source schemas change without warning — adding, removing, or modifying columns — silently breaking downstream pipelines, models, and reports.",
      topic: "Data Quality"
    },
    {
      question: "What is the role of a 'data governance council'?",
      options: [
        "Writing all SQL queries used across the entire organization",
        "Setting data policies, resolving conflicts, and prioritizing governance initiatives",
        "Managing the company's social media data and marketing analytics",
        "Reviewing and approving every individual dashboard design created"
      ],
      correct_answer: "Setting data policies, resolving conflicts, and prioritizing governance initiatives",
      explanation: "A governance council brings together cross-functional stakeholders to establish policies, resolve data ownership disputes, and align governance with business priorities.",
      topic: "Data Governance"
    },
    {
      question: "How should a CSM measure success of a data catalog deployment?",
      options: [
        "By counting the total number of software features purchased",
        "By tracking adoption, governance coverage, and impact on business KPIs",
        "By measuring the total disk storage space the catalog consumes",
        "By tallying the number of support tickets filed by catalog users"
      ],
      correct_answer: "By tracking adoption, governance coverage, and impact on business KPIs",
      explanation: "Success should be measured through adoption (active users, searches), governance coverage (% assets documented), and business impact (reduced time-to-insight).",
      topic: "CSM Strategy"
    },
    {
      question: "What is 'data observability'?",
      options: [
        "The ability to view data records displayed on a computer screen",
        "Monitoring data health across pipelines: freshness, volume, schema, distribution",
        "A specialized type of data encryption for observable audit trails",
        "A business intelligence dashboard showing real-time company revenue"
      ],
      correct_answer: "Monitoring data health across pipelines: freshness, volume, schema, distribution",
      explanation: "Data observability applies DevOps-style monitoring to data, tracking freshness, volume, schema changes, and anomalies to detect and resolve issues proactively.",
      topic: "Data Quality"
    },
    {
      question: "What is 'reverse ETL'?",
      options: [
        "Undoing and rolling back all previously applied data transformations",
        "Syncing warehouse data back to operational tools like CRMs and marketing",
        "Extracting data from systems in reverse chronological time order",
        "Loading data into source systems before extracting it from targets"
      ],
      correct_answer: "Syncing warehouse data back to operational tools like CRMs and marketing",
      explanation: "Reverse ETL pushes curated warehouse data back into business tools (Salesforce, HubSpot, etc.), enabling operational teams to act on warehouse-quality data.",
      topic: "Modern Data Stack"
    },
    {
      question: "What challenge does 'data silos' present to organizations?",
      options: [
        "Having too much data concentrated in a single central system",
        "Data trapped in isolated systems, preventing cross-functional visibility",
        "Data that is organized too well across different department teams",
        "Having too many skilled data engineers on the organization's staff"
      ],
      correct_answer: "Data trapped in isolated systems, preventing cross-functional visibility",
      explanation: "Data silos occur when data is isolated in departmental systems, preventing holistic analysis, creating conflicting versions of truth, and hindering collaboration.",
      topic: "Data Governance"
    },
    {
      question: "How does a business glossary contribute to data governance?",
      options: [
        "By providing distributed storage for raw data source files",
        "By establishing shared vocabulary ensuring consistent data interpretation",
        "By automating ETL pipeline execution on a recurring schedule",
        "By encrypting all business reports before distribution to users"
      ],
      correct_answer: "By establishing shared vocabulary ensuring consistent data interpretation",
      explanation: "A business glossary creates a single source of truth for business terminology, reducing confusion over metric definitions and ensuring consistent data interpretation.",
      topic: "Metadata Management"
    },
    {
      question: "What is 'data mesh' a response to?",
      options: [
        "The rising costs of cloud-based data storage infrastructure",
        "Bottlenecks and scaling issues with centralized data teams and architectures",
        "The lack of available business intelligence visualization tools",
        "A global shortage of qualified data scientists and ML engineers"
      ],
      correct_answer: "Bottlenecks and scaling issues with centralized data teams and architectures",
      explanation: "Data mesh emerged as a response to centralized data teams becoming bottlenecks. Distributing ownership to domains aims to scale data management as complexity grows.",
      topic: "Data Architecture"
    },
    {
      question: "What key metric should a CSM track during customer onboarding?",
      options: [
        "The total number of physical servers the customer currently owns",
        "Time to first value — how quickly users complete meaningful actions",
        "The customer's annual revenue reported in their financial filings",
        "How many competitor products the customer is currently evaluating"
      ],
      correct_answer: "Time to first value — how quickly users complete meaningful actions",
      explanation: "Time to first value measures onboarding effectiveness. Tracking how quickly users perform meaningful actions correlates with long-term adoption and retention.",
      topic: "CSM Strategy"
    },
    {
      question: "What is 'federated governance' in a data mesh context?",
      options: [
        "Each domain has completely independent governance with zero coordination",
        "Global policies set centrally, executed and adapted by domain teams locally",
        "A government regulatory body that oversees all organizational data assets",
        "Only the centralized IT department governs all data across every domain"
      ],
      correct_answer: "Global policies set centrally, executed and adapted by domain teams locally",
      explanation: "Federated governance balances central standards with domain autonomy. The governance council sets global policies while domain teams adapt and enforce them locally.",
      topic: "Data Architecture"
    },
    {
      question: "What is the 'data as a product' principle?",
      options: [
        "Selling raw organizational data to external third-party buyers",
        "Ensuring datasets are discoverable, trustworthy, interoperable, with SLAs",
        "Only creating data assets that have direct measurable monetary value",
        "Packaging all organizational data into consumer-facing mobile applications"
      ],
      correct_answer: "Ensuring datasets are discoverable, trustworthy, interoperable, with SLAs",
      explanation: "Treating data as a product means datasets should have clear ownership, quality guarantees, documentation, and SLAs — just like a team would treat their software product.",
      topic: "Data Architecture"
    },
    {
      question: "How does data lineage support debugging in data pipelines?",
      options: [
        "It automatically detects and fixes all bugs in pipeline code",
        "It traces data from the failure point back to where issues originated",
        "It prevents any bugs from ever occurring in data pipelines",
        "It eliminates the need for any data testing or validation steps"
      ],
      correct_answer: "It traces data from the failure point back to where issues originated",
      explanation: "When an issue is found, lineage enables root cause analysis by tracing data upstream to identify exactly where the problem was introduced — saving debugging time.",
      topic: "Data Lineage"
    },
    {
      question: "What is the primary risk of 'shadow IT' data practices?",
      options: [
        "Lower overall cloud infrastructure and computing costs",
        "Ungoverned data copies causing security risks and inconsistent insights",
        "Faster data processing speeds across all analytical workloads",
        "Better and more creative data visualization design approaches"
      ],
      correct_answer: "Ungoverned data copies causing security risks and inconsistent insights",
      explanation: "Shadow IT means teams creating ungoverned data copies and tools outside official channels, leading to security gaps, compliance risks, and conflicting analyses.",
      topic: "Data Governance"
    },
    {
      question: "How can a CSM handle a 'detractor' customer not seeing value?",
      options: [
        "Avoid contacting the customer until their contract renewal date",
        "Understand their pain points, create a success plan, and show quick wins",
        "Immediately offer a significant discount on their subscription price",
        "Suggest the customer evaluate and switch to a competitor product"
      ],
      correct_answer: "Understand their pain points, create a success plan, and show quick wins",
      explanation: "Effective CSMs address detractors by understanding challenges, co-creating a focused success plan with achievable milestones, and demonstrating value through relevant wins.",
      topic: "CSM Strategy"
    },
    {
      question: "What is the concept of 'data fabric' architecture?",
      options: [
        "A physical network of specialized data transmission fiber cables",
        "An AI-driven architecture automating integration and governance across environments",
        "A specific type of data compression algorithm for fabric-like patterns",
        "A method for physically printing data onto textile fabric materials"
      ],
      correct_answer: "An AI-driven architecture automating integration and governance across environments",
      explanation: "Data fabric uses AI and metadata intelligence to create a unified management layer that automates integration, governance, and access across heterogeneous environments.",
      topic: "Data Architecture"
    },
    {
      question: "Why is 'data literacy' critical for data democratization to succeed?",
      options: [
        "Because every employee needs to become a certified data engineer",
        "Because without it, broad access leads to misinterpretation and poor decisions",
        "Because data literacy is only needed by C-suite executive leadership",
        "Because modern tools are not intuitive enough to use without training"
      ],
      correct_answer: "Because without it, broad access leads to misinterpretation and poor decisions",
      explanation: "Data literacy is essential because without it, democratization backfires — untrained users misinterpret data, make poor decisions, and lose trust in data assets.",
      topic: "Data Democratization"
    },
    {
      question: "What is a 'semantic layer' in the modern data stack?",
      options: [
        "A layer that automatically translates data into different spoken languages",
        "A business-friendly abstraction mapping terms to underlying data models",
        "A security layer that encrypts all data using semantic encryption keys",
        "A storage layer specifically designed for unstructured text document data"
      ],
      correct_answer: "A business-friendly abstraction mapping terms to underlying data models",
      explanation: "A semantic layer provides a business-friendly view mapping concepts to technical models, ensuring consistent metrics and enabling self-service analytics without SQL.",
      topic: "Modern Data Stack"
    },
    {
      question: "How should data contracts handle schema evolution?",
      options: [
        "Schema changes should never be allowed under any circumstances",
        "Through versioning, backward compatibility, and notification processes",
        "By automatically force-updating all downstream consumer systems instantly",
        "By storing each schema version as a completely separate physical table"
      ],
      correct_answer: "Through versioning, backward compatibility, and notification processes",
      explanation: "Data contracts should include versioning policies, require backward-compatible changes by default, and have clear notification processes for breaking changes.",
      topic: "Data Contracts"
    },
    {
      question: "What is 'metadata-driven automation' in modern data management?",
      options: [
        "Using robotic process automation to manually tag data assets",
        "Leveraging metadata signals to trigger workflows and enforce policies automatically",
        "Storing metadata in automated cloud backup and recovery systems",
        "Automatically generating SQL queries from natural language text input"
      ],
      correct_answer: "Leveraging metadata signals to trigger workflows and enforce policies automatically",
      explanation: "Metadata-driven automation uses signals like usage patterns and quality metrics to automatically trigger actions — alerting on stale data, suggesting optimizations, or enforcing policies.",
      topic: "Active Metadata"
    },
    {
      question: "What is the 'DAMA-DMBOK' framework?",
      options: [
        "A vendor-specific cloud computing platform certification program",
        "A comprehensive body of knowledge for data management best practices",
        "A specialized programming language designed for data pipeline development",
        "A specific commercial data catalog product sold by DAMA International"
      ],
      correct_answer: "A comprehensive body of knowledge for data management best practices",
      explanation: "DAMA-DMBOK is an industry-standard framework defining data management disciplines including governance, quality, architecture, metadata, and security.",
      topic: "Data Governance"
    },
    {
      question: "How does embedding governance into engineering workflows improve compliance?",
      options: [
        "It doesn't help — governance and engineering must remain fully separate",
        "By making governance automated and integrated rather than a manual afterthought",
        "By intentionally slowing down all data pipeline execution for review",
        "By requiring manual human approval for every single database query run"
      ],
      correct_answer: "By making governance automated and integrated rather than a manual afterthought",
      explanation: "Embedded governance automates policy enforcement within pipelines — applying access controls, classification, and quality checks as part of the workflow rather than separately.",
      topic: "Data Governance"
    },
    {
      question: "What are the challenges of 'data cataloging at scale'?",
      options: [
        "Purchasing enough individual software licenses for every user",
        "Maintaining accurate metadata across thousands of assets while driving adoption",
        "Creating a sufficiently large physical storage room for catalog books",
        "Cataloging only the ten most important tables in the entire warehouse"
      ],
      correct_answer: "Maintaining accurate metadata across thousands of assets while driving adoption",
      explanation: "At scale, challenges include keeping metadata current across thousands of assets, driving broad adoption, automating curation, and maintaining quality across the full data estate.",
      topic: "Data Catalogs & Governance"
    },
    {
      question: "What is a 'data marketplace' within a data mesh?",
      options: [
        "A public website for purchasing external third-party datasets",
        "An internal platform where teams publish and discover data products",
        "A financial exchange for trading data asset futures contracts",
        "An online store for purchasing business intelligence tool licenses"
      ],
      correct_answer: "An internal platform where teams publish and discover data products",
      explanation: "A data marketplace is an internal platform where domain teams publish data products and other teams discover and consume them — facilitating sharing across organizational boundaries.",
      topic: "Data Architecture"
    },
    {
      question: "How should a CSM structure a Quarterly Business Review (QBR)?",
      options: [
        "Focus entirely on presenting new product feature release updates",
        "Review adoption, outcomes, goals, and risks tied to strategic objectives",
        "Only discuss subscription billing details and contract renewal terms",
        "Present a generic industry slide deck with broad market statistics"
      ],
      correct_answer: "Review adoption, outcomes, goals, and risks tied to strategic objectives",
      explanation: "An effective QBR connects product metrics to business outcomes, reviews progress, identifies risks, and aligns priorities — always tying back to the customer's strategy.",
      topic: "CSM Strategy"
    },
    {
      question: "What is the difference between 'data provenance' and 'data lineage'?",
      options: [
        "They are completely identical concepts with interchangeable definitions",
        "Provenance focuses on origin and authenticity; lineage tracks movement and transformations",
        "Lineage is about long-term data storage; provenance is about data deletion",
        "Provenance is exclusively a legal term; lineage is exclusively a technical term"
      ],
      correct_answer: "Provenance focuses on origin and authenticity; lineage tracks movement and transformations",
      explanation: "Provenance is about the origin and authenticity of data (trustworthiness), while lineage maps the journey and transformations data undergoes through the pipeline.",
      topic: "Data Lineage"
    },
    {
      question: "What is 'consent management' in the context of data privacy?",
      options: [
        "Managing employee contract agreements and employment paperwork",
        "Tracking and enforcing user preferences for personal data processing",
        "Getting internal approval before building any new data pipelines",
        "Managing enterprise software license agreements and vendor contracts"
      ],
      correct_answer: "Tracking and enforcing user preferences for personal data processing",
      explanation: "Consent management involves capturing, storing, and enforcing individuals' preferences about data usage — a key requirement under GDPR, CCPA, and other privacy regulations.",
      topic: "Compliance"
    },
    {
      question: "What is the 'crawl, walk, run' approach to governance implementation?",
      options: [
        "A mandatory physical fitness program designed for data team members",
        "A phased approach from basic inventory to automated enforcement and optimization",
        "Testing data pipeline execution at three different processing speed levels",
        "Processing incoming data sequentially in three separate ordered batches"
      ],
      correct_answer: "A phased approach from basic inventory to automated enforcement and optimization",
      explanation: "Crawl, walk, run is maturity-based: start with basic cataloging and policies (crawl), expand to active governance (walk), then optimize with automation and AI (run).",
      topic: "Data Governance"
    }
  ]
}
