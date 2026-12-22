import { defineArrayMember, defineField, defineType } from "sanity";

// Vervangt @operationnation/sanity-plugin-schema-markup (alleen Sanity 3 en
// React 18, niet meer onderhouden). Zelfde type- en veldnamen als de plugin,
// zodat de bestaande data in Site Settings zonder migratie blijft werken.
// De site gebruikt het eerste item: siteSchema.astro (JSON-LD) en
// siteMeta.astro (og:url).
const personType = defineType({
  name: "personType",
  title: "Person",
  type: "object",
  fields: [
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      hidden: true,
      initialValue: "Person",
    }),
    defineField({ name: "name", title: "Name", type: "string" }),
    defineField({ name: "url", title: "Url", type: "url" }),
    defineField({ name: "image", title: "Image", type: "image" }),
    defineField({ name: "jobTitle", title: "Job Title", type: "string" }),
    defineField({
      name: "worksFor",
      title: "Company",
      type: "object",
      fields: [
        defineField({
          name: "type",
          title: "Type",
          type: "string",
          initialValue: "Organization",
        }),
        defineField({ name: "name", title: "Company Name", type: "string" }),
      ],
    }),
    defineField({ name: "description", title: "Description", type: "string" }),
    defineField({ name: "email", title: "E-mail", type: "string" }),
    defineField({ name: "telephone", title: "Telephone", type: "string" }),
    defineField({ name: "gender", title: "Gender", type: "string" }),
    defineField({ name: "spouse", title: "Spouse", type: "string" }),
    defineField({ name: "parent", title: "Parent", type: "string" }),
    defineField({
      name: "birthDate",
      title: "Birth Date",
      type: "date",
      options: { dateFormat: "YYYY-MM-DD" },
    }),
    defineField({
      name: "address",
      title: "Address",
      type: "object",
      fields: [
        defineField({
          name: "type",
          title: "Type",
          type: "string",
          hidden: true,
          initialValue: "PostalAddress",
        }),
        defineField({ name: "streetAddress", title: "Street", type: "string" }),
        defineField({ name: "addressLocality", title: "City", type: "string" }),
        defineField({
          name: "addressRegion",
          title: "State/Province/Region",
          type: "string",
        }),
        defineField({ name: "postalCode", title: "Postal Code", type: "string" }),
        defineField({ name: "addressCountry", title: "Country", type: "string" }),
      ],
    }),
    defineField({
      name: "sameAs",
      title: "Social Profiles",
      description: "Add social profile url on each field",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "id",
      title: "@id (optional)",
      description:
        "A unique identifier that helps search engines link related information on the web.",
      type: "string",
    }),
  ],
  preview: { select: { title: "name", subtitle: "type" } },
});

const schemaMarkupType = defineType({
  name: "schemaMarkup",
  title: "Schema Markup",
  type: "array",
  of: [defineArrayMember({ type: "personType" })],
});

export const schemaMarkupTypes = [schemaMarkupType, personType];
