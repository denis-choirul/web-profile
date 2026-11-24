import { Document, Font, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";
import { bareUrl, type Resume } from "@/app/data/resume";

/**
 * The downloadable CV. Mirrors the /resume page layout: one column, real text,
 * standard headings, no graphics, so ATS parsers read it top to bottom.
 * Helvetica is a built-in PDF font, so nothing needs to be embedded.
 */
// Never hyphenate: a split keyword ("Post-greSQL") is a missed ATS match.
Font.registerHyphenationCallback((word) => [word]);

const s = StyleSheet.create({
  page: {
    paddingVertical: 34,
    paddingHorizontal: 42,
    fontFamily: "Helvetica",
    fontSize: 9.5,
    lineHeight: 1.35,
    color: "#111",
  },
  name: { fontSize: 19, lineHeight: 1.15, fontFamily: "Helvetica-Bold" },
  title: { fontSize: 11.5, lineHeight: 1.2, marginTop: 3, marginBottom: 5 },
  link: { color: "#111", textDecoration: "none" },
  section: { marginTop: 10 },
  heading: {
    fontSize: 10.5,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 0.4,
    borderBottomWidth: 0.8,
    borderBottomColor: "#111",
    paddingBottom: 1.5,
    marginBottom: 4,
  },
  bold: { fontFamily: "Helvetica-Bold" },
  row: { flexDirection: "row", justifyContent: "space-between" },
  entry: { marginTop: 6 },
  bullet: { flexDirection: "row", marginTop: 1.5, paddingLeft: 8 },
  bulletDot: { width: 9 },
  bulletText: { flex: 1 },
});

export function ResumeDocument({ r }: { r: Resume }) {
  return (
    <Document title={`${r.name} - Resume`} author={r.name} subject={r.title}>
      <Page size="A4" style={s.page}>
        <Text style={s.name}>{r.name}</Text>
        <Text style={s.title}>{r.title}</Text>
        <Text>
          {r.location} · {r.availability}
        </Text>
        <Text>
          {r.phone} ·{" "}
          <Link style={s.link} src={`mailto:${r.email}`}>
            {r.email}
          </Link>{" "}
          ·{" "}
          <Link style={s.link} src={r.linkedin}>
            {bareUrl(r.linkedin)}
          </Link>
        </Text>
        <Text>
          <Link style={s.link} src={r.github}>
            {bareUrl(r.github)}
          </Link>{" "}
          ·{" "}
          <Link style={s.link} src={r.website}>
            {bareUrl(r.website)}
          </Link>
        </Text>

        <Section title="Summary">
          <Text>{r.summary}</Text>
        </Section>

        <Section title="Skills">
          {r.skills.map((g) => (
            <Text key={g.group}>
              <Text style={s.bold}>{g.group}:</Text> {g.items.join(", ")}
            </Text>
          ))}
        </Section>

        <Section title="Experience">
          {r.experience.map((e, i) => (
            <View key={`${e.role}-${e.org}`} style={i ? s.entry : undefined}>
              <View style={s.row} wrap={false}>
                <Text style={s.bold}>{e.role}</Text>
                <Text>{e.period}</Text>
              </View>
              <Text>{e.org}</Text>
              {e.points.map((p) => (
                <View key={p} style={s.bullet}>
                  <Text style={s.bulletDot}>•</Text>
                  <Text style={s.bulletText}>{p}</Text>
                </View>
              ))}
            </View>
          ))}
        </Section>

        <Section title="Selected Projects">
          {r.projects.map((p, i) => (
            <View key={p.title} style={i ? s.entry : undefined} wrap={false}>
              <Text style={s.bold}>
                {p.title}, {p.subtitle}
              </Text>
              <Text>{p.summary}</Text>
              <Text>
                <Text style={s.bold}>Tech:</Text> {p.tech.join(", ")}
              </Text>
            </View>
          ))}
        </Section>

        <Section title="Education">
          {r.education.map((e, i) => (
            <View key={e.degree} style={i ? s.entry : undefined} wrap={false}>
              <View style={s.row}>
                <Text style={s.bold}>{e.degree}</Text>
                <Text>{e.period}</Text>
              </View>
              <Text>{e.school}</Text>
            </View>
          ))}
        </Section>

        <Section title="Languages">
          <Text>{r.languages}</Text>
        </Section>
      </Page>
    </Document>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={s.section}>
      {/* keep a heading with at least the start of its content */}
      <Text style={s.heading} minPresenceAhead={40}>
        {title}
      </Text>
      {children}
    </View>
  );
}
