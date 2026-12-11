import React from 'react';
import type { CmsConfig } from '../../cms/types';
import {
  SectionGroup,
  TextField,
  ColorField,
  ImageField,
  ImageListField,
  VideoField,
  PdfFileField,
  StringListEditor,
  EntityListEditor,
} from './AdminControls';

interface EditorProps {
  draft: CmsConfig;
  updateDraft: (updater: (prev: CmsConfig) => CmsConfig) => void;
}

export const ProjectsEditorSection: React.FC<EditorProps> = ({ draft, updateDraft }) => {
  const { projects } = draft;
  const setProjects = (patch: Partial<CmsConfig['projects']>) =>
    updateDraft((prev) => ({ ...prev, projects: { ...prev.projects, ...patch } }));

  return (
    <div className="space-y-5">
      <SectionGroup groupId="projects-header" title="Projects Header & Bottom Inquiry Banner">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Header Badge" value={projects.header.badge} onChange={(badge) => setProjects({ header: { ...projects.header, badge } })} />
          <TextField label="Header Title" value={projects.header.title} onChange={(title) => setProjects({ header: { ...projects.header, title } })} />
        </div>
        <TextField label="Header Subtitle" value={projects.header.subtitle} onChange={(subtitle) => setProjects({ header: { ...projects.header, subtitle } })} multiline rows={2} />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
          <TextField label="CTA Eyebrow" value={projects.ctaEyebrow} onChange={(ctaEyebrow) => setProjects({ ctaEyebrow })} />
          <TextField label="CTA Heading" value={projects.ctaHeading} onChange={(ctaHeading) => setProjects({ ctaHeading })} />
          <TextField label="CTA Button" value={projects.ctaButton} onChange={(ctaButton) => setProjects({ ctaButton })} />
        </div>
        <TextField label="CTA Description / Subtitle" value={projects.ctaSubtitle} onChange={(ctaSubtitle) => setProjects({ ctaSubtitle })} multiline rows={2} />
      </SectionGroup>

      <SectionGroup groupId="projects-pipeline" title="Upcoming Pipeline 3D Carousel Header">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Pipeline Badge / Eyebrow" value={projects.upcomingEyebrow} onChange={(upcomingEyebrow) => setProjects({ upcomingEyebrow })} />
          <TextField label="Pipeline Heading" value={projects.upcomingHeading} onChange={(upcomingHeading) => setProjects({ upcomingHeading })} />
        </div>
        <TextField label="Pipeline Subtitle" value={projects.upcomingSubtitle} onChange={(upcomingSubtitle) => setProjects({ upcomingSubtitle })} multiline rows={2} />
      </SectionGroup>

      <EntityListEditor
        groupId="projects-featured"
        title="Featured Case Studies (Scroll Stepper & Morphing Sub-Images)"
        items={projects.featuredProjects}
        onChange={(featuredProjects) => setProjects({ featuredProjects })}
        createNew={() => ({
          id: `proj-${Date.now()}`,
          num: String(projects.featuredProjects.length + 1).padStart(2, '0'),
          tabLabel: 'NEW PROJECT',
          shortTitle: 'New Structural Project',
          title: 'New Structural Project Title',
          sector: 'Commercial Building',
          tags: ['AISC 360', 'Tekla BIM'],
          description: 'Structural steel detailing package with shop drawings and connection engineering.',
          tonnage: '1,200 Tons',
          standard: 'AISC 360-16',
          location: 'USA',
          deliverables: '3D Tekla Model & Shop Drawings',
          cardColor: '#E3F0F9',
          accentColor: '#0284C7',
          textColor: '#082F49',
          pillBg: 'rgba(2, 132, 199, 0.12)',
          previewImage: '/projects/The Campbell Bldg.B preview.webp',
          sheets: ['/projects/The Campbell Bldg.B preview.webp'],
        })}
        getTitle={(p) => `${p.num}. ${p.title}`}
        getSubtitle={(p) => `${p.location} · ${p.tonnage}`}
        addButtonLabel="Add Project Case Study"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <TextField label="Num" value={item.num} onChange={(num) => update({ num })} />
              <TextField label="Tab Label" value={item.tabLabel} onChange={(tabLabel) => update({ tabLabel })} />
              <TextField label="Short Title" value={item.shortTitle} onChange={(shortTitle) => update({ shortTitle })} />
              <TextField label="Location" value={item.location} onChange={(location) => update({ location })} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TextField label="Full Title" value={item.title} onChange={(title) => update({ title })} />
              <TextField label="Sector" value={item.sector} onChange={(sector) => update({ sector })} />
              <TextField label="Tonnage" value={item.tonnage} onChange={(tonnage) => update({ tonnage })} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField label="Code Standard" value={item.standard} onChange={(standard) => update({ standard })} />
              <TextField label="Deliverables" value={item.deliverables} onChange={(deliverables) => update({ deliverables })} />
            </div>
            <TextField label="Description" value={item.description} onChange={(description) => update({ description })} multiline rows={2} />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <ColorField label="Folder Tint Bg" value={item.cardColor} onChange={(cardColor) => update({ cardColor })} />
              <ColorField label="Accent Color" value={item.accentColor} onChange={(accentColor) => update({ accentColor })} />
              <ColorField label="Text Color" value={item.textColor} onChange={(textColor) => update({ textColor })} />
            </div>
            <StringListEditor label="Project Tags" items={item.tags} onChange={(tags) => update({ tags })} addLabel="Add Tag" />
            <ImageField label="Main Cover Image" value={item.previewImage} onChange={(previewImage) => update({ previewImage })} />
            <ImageListField label="Project Sub-Images (Morphing Grid Gallery)" items={item.sheets} onChange={(sheets) => update({ sheets })} />
          </div>
        )}
      />

      <EntityListEditor
        groupId="projects-pipeline"
        title="Upcoming Pipeline 3D Arc Carousel Cards"
        items={projects.upcomingPipeline}
        onChange={(upcomingPipeline) => setProjects({ upcomingPipeline })}
        createNew={() => ({
          id: `up-${Date.now()}`,
          image: '/upcoming/image.webp',
          title: 'New Pipeline Project',
          category: 'Commercial Steel',
          location: 'Austin, TX',
          tons: '1,100 Tons',
          description: 'Upcoming structural steel tender and BIM detailing package.',
          status: 'Pre-Bid BIM',
        })}
        getTitle={(u) => u.title}
        getSubtitle={(u) => `${u.location} · ${u.tons}`}
        addButtonLabel="Add Pipeline Project"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField label="Project Title" value={item.title} onChange={(title) => update({ title })} />
              <TextField label="Category" value={item.category} onChange={(category) => update({ category })} />
              <TextField label="Location" value={item.location} onChange={(location) => update({ location })} />
              <TextField label="Tonnage" value={item.tons} onChange={(tons) => update({ tons })} />
            </div>
            <TextField label="Status Pill" value={item.status} onChange={(status) => update({ status })} />
            <TextField label="Description" value={item.description} onChange={(description) => update({ description })} multiline rows={2} />
            <ImageField label="Card Image" value={item.image} onChange={(image) => update({ image })} />
          </div>
        )}
      />
    </div>
  );
};

export const DrawingsEditorSection: React.FC<EditorProps> = ({ draft, updateDraft }) => {
  const { drawings } = draft;
  const setDrawings = (patch: Partial<CmsConfig['drawings']>) =>
    updateDraft((prev) => ({ ...prev, drawings: { ...prev.drawings, ...patch } }));

  return (
    <div className="space-y-5">
      <SectionGroup groupId="drawings-header" title="Sample Drawings Header & Copy">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Header Badge" value={drawings.header.badge} onChange={(badge) => setDrawings({ header: { ...drawings.header, badge } })} />
          <TextField label="Download Package Button Label" value={drawings.downloadButtonLabel} onChange={(downloadButtonLabel) => setDrawings({ downloadButtonLabel })} />
        </div>
        <TextField label="Header Title" value={drawings.header.title} onChange={(title) => setDrawings({ header: { ...drawings.header, title } })} />
        <TextField label="Header Subtitle" value={drawings.header.subtitle} onChange={(subtitle) => setDrawings({ header: { ...drawings.header, subtitle } })} multiline rows={2} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <TextField label="Gallery Eyebrow" value={drawings.sectionEyebrow} onChange={(sectionEyebrow) => setDrawings({ sectionEyebrow })} />
          <TextField label="Gallery Heading" value={drawings.sectionHeading} onChange={(sectionHeading) => setDrawings({ sectionHeading })} />
        </div>
        <TextField label="Gallery Subtitle" value={drawings.sectionSubtitle} onChange={(sectionSubtitle) => setDrawings({ sectionSubtitle })} multiline rows={2} />
      </SectionGroup>

      <EntityListEditor
        groupId="drawings-sheets"
        title="Inspectable Sample Drawing Sheets"
        items={drawings.drawings}
        onChange={(list) => setDrawings({ drawings: list })}
        createNew={() => ({
          id: `sd-${Date.now()}`,
          title: 'New Shop Drawing Sheet',
          category: 'shop' as const,
          categoryLabel: 'Shop Drawings',
          image: '/uploads/2025/08/Shop-Drawings-1-400x284.webp',
        })}
        getTitle={(d) => d.title}
        getSubtitle={(d) => d.categoryLabel}
        addButtonLabel="Add Drawing Sheet"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TextField label="Drawing Title" value={item.title} onChange={(title) => update({ title })} />
              <label className="block space-y-1.5">
                <span className="block text-xs font-semibold text-slate-700">Filter Category</span>
                <select
                  value={item.category}
                  onChange={(e) => {
                    const cat = e.target.value as 'shop' | 'ab' | 'structural' | 'misc';
                    const labels = {
                      shop: 'Shop Drawings',
                      ab: 'AB & Embed Plans',
                      structural: 'Structural Steel',
                      misc: 'Miscellaneous Steel',
                    };
                    update({ category: cat, categoryLabel: labels[cat] });
                  }}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                >
                  <option value="shop">Shop Drawings</option>
                  <option value="ab">AB &amp; Embed Plans</option>
                  <option value="structural">Structural Steel</option>
                  <option value="misc">Miscellaneous Steel</option>
                </select>
              </label>
              <TextField label="Category Label" value={item.categoryLabel} onChange={(categoryLabel) => update({ categoryLabel })} />
            </div>
            <ImageField label="Drawing Sheet Image" value={item.image} onChange={(image) => update({ image })} />
          </div>
        )}
      />

      <EntityListEditor
        groupId="drawings-notes"
        title="Sample Drawings — Bottom QA & Standards Cards"
        items={drawings.qualityNotes}
        onChange={(qualityNotes) => setDrawings({ qualityNotes })}
        createNew={() => ({
          id: `qn-${Date.now()}`,
          value: 'New QA Note',
          label: 'Drawing Standard',
          description: 'Detailed fabrication drawing standard and QA verification note.',
          color: '#0099ff',
        })}
        getTitle={(n) => n.value}
        getSubtitle={(n) => n.label}
        addButtonLabel="Add Drawing QA Card"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TextField label="Card Title / Value" value={item.value} onChange={(value) => update({ value })} />
              <TextField label="Subtitle / Label" value={item.label} onChange={(label) => update({ label })} />
              <ColorField label="Accent Color" value={item.color ?? '#0099ff'} onChange={(color) => update({ color })} />
            </div>
            <TextField label="Description" value={item.description ?? ''} onChange={(description) => update({ description })} multiline rows={2} />
          </div>
        )}
      />
    </div>
  );
};

export const TeamEditorSection: React.FC<EditorProps> = ({ draft, updateDraft }) => {
  const { team } = draft;
  const setTeam = (patch: Partial<CmsConfig['team']>) =>
    updateDraft((prev) => ({ ...prev, team: { ...prev.team, ...patch } }));

  return (
    <div className="space-y-5">
      <SectionGroup groupId="team-header" title="Our Team Header & Intro">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Header Badge" value={team.header.badge} onChange={(badge) => setTeam({ header: { ...team.header, badge } })} />
          <TextField label="Section Eyebrow" value={team.sectionEyebrow} onChange={(sectionEyebrow) => setTeam({ sectionEyebrow })} />
        </div>
        <TextField label="Header Title" value={team.header.title} onChange={(title) => setTeam({ header: { ...team.header, title } })} />
        <TextField label="Header Subtitle" value={team.header.subtitle} onChange={(subtitle) => setTeam({ header: { ...team.header, subtitle } })} multiline rows={2} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Leadership Section Heading" value={team.sectionHeading} onChange={(sectionHeading) => setTeam({ sectionHeading })} />
          <TextField label="Leadership Section Subtitle" value={team.sectionSubtitle} onChange={(sectionSubtitle) => setTeam({ sectionSubtitle })} />
        </div>
      </SectionGroup>

      <EntityListEditor
        groupId="team-members"
        title="Leadership & Project Managers"
        items={team.members}
        onChange={(members) => setTeam({ members })}
        createNew={() => ({
          id: `tm-${Date.now()}`,
          name: 'New Team Lead',
          role: 'Project Manager',
          image: '/uploads/2025/07/3.webp',
          description: 'Leads steel detailing teams and quality checks from 3D Tekla modeling to shop release.',
        })}
        getTitle={(m) => m.name}
        getSubtitle={(m) => m.role}
        addButtonLabel="Add Team Member"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField label="Full Name" value={item.name} onChange={(name) => update({ name })} />
              <TextField label="Role / Designation" value={item.role} onChange={(role) => update({ role })} />
            </div>
            <TextField
              label="Hover Bio / Description"
              value={item.description ?? ''}
              onChange={(description) => update({ description })}
              multiline
              rows={3}
            />
            <ImageField label="Portrait Photo" value={item.image} onChange={(image) => update({ image })} />
          </div>
        )}
      />

      <EntityListEditor
        groupId="team-highlights"
        title="Bottom Production Strength Highlights"
        items={team.highlights}
        onChange={(highlights) => setTeam({ highlights })}
        createNew={() => ({ id: `th-${Date.now()}`, value: 'New Highlight', label: 'Metric', description: 'Team strength detail.' })}
        getTitle={(h) => h.value}
        addButtonLabel="Add Team Highlight"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TextField label="Headline Value" value={item.value} onChange={(value) => update({ value })} />
              <TextField label="Label" value={item.label} onChange={(label) => update({ label })} />
              <ColorField label="Accent Color" value={item.color ?? '#0099ff'} onChange={(color) => update({ color })} />
            </div>
            <TextField label="Description" value={item.description ?? ''} onChange={(description) => update({ description })} multiline rows={2} />
          </div>
        )}
      />
    </div>
  );
};

export const CareersEditorSection: React.FC<EditorProps> = ({ draft, updateDraft }) => {
  const { careers } = draft;
  const setCareers = (patch: Partial<CmsConfig['careers']>) =>
    updateDraft((prev) => ({ ...prev, careers: { ...prev.careers, ...patch } }));

  return (
    <div className="space-y-5">
      <SectionGroup groupId="careers-header" title="Careers Page Header & Banner">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Header Badge" value={careers.header.badge} onChange={(badge) => setCareers({ header: { ...careers.header, badge } })} />
          <TextField label="Section Eyebrow" value={careers.sectionEyebrow} onChange={(sectionEyebrow) => setCareers({ sectionEyebrow })} />
        </div>
        <TextField label="Header Title" value={careers.header.title} onChange={(title) => setCareers({ header: { ...careers.header, title } })} />
        <TextField label="Header Subtitle" value={careers.header.subtitle} onChange={(subtitle) => setCareers({ header: { ...careers.header, subtitle } })} multiline rows={2} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Openings Section Heading" value={careers.sectionHeading} onChange={(sectionHeading) => setCareers({ sectionHeading })} />
          <TextField label="Openings Section Subtitle" value={careers.sectionSubtitle} onChange={(sectionSubtitle) => setCareers({ sectionSubtitle })} />
        </div>
      </SectionGroup>

      <EntityListEditor
        groupId="careers-jobs"
        title="Open Career Positions (Adaptive Grid on Careers Page)"
        items={careers.jobs}
        onChange={(jobs) => setCareers({ jobs })}
        createNew={() => ({
          id: `job-${Date.now()}`,
          title: 'Sr. Tekla Structural Steel Detailer',
          department: 'Structural Detailing',
          location: 'Bengaluru (HQ) / Coimbatore Branch',
          description: 'Lead 3D Tekla modeling, connection checking, and shop fabrication packages for North American commercial and industrial steel builds.',
          requirements: [
            '5+ years Tekla Structures detailing experience',
            'Knowledge of AISC 360 & CISC standards',
            'Experience checking shop & GA erection drawings',
          ],
        })}
        getTitle={(j) => j.title}
        getSubtitle={(j) => `${j.department} · ${j.location}`}
        addButtonLabel="Add Career Position"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <TextField label="Job Role Title" value={item.title} onChange={(title) => update({ title })} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField label="Department" value={item.department} onChange={(department) => update({ department })} />
              <TextField label="Location / Mode" value={item.location} onChange={(location) => update({ location })} />
            </div>
            <TextField label="Role Summary & Responsibilities" value={item.description} onChange={(description) => update({ description })} multiline rows={3} />
            <StringListEditor label="Qualification Requirements" items={item.requirements} onChange={(requirements) => update({ requirements })} addLabel="Add Requirement" />
          </div>
        )}
      />
    </div>
  );
};

export const ContactEditorSection: React.FC<EditorProps> = ({ draft, updateDraft }) => {
  const { contact } = draft;
  const setContact = (patch: Partial<CmsConfig['contact']>) =>
    updateDraft((prev) => ({ ...prev, contact: { ...prev.contact, ...patch } }));

  return (
    <div className="space-y-5">
      <SectionGroup groupId="contact-video" title="Contact Page Header & Brand Film Showcase">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Header Badge" value={contact.header.badge} onChange={(badge) => setContact({ header: { ...contact.header, badge } })} />
          <TextField label="Video Section Eyebrow" value={contact.videoEyebrow} onChange={(videoEyebrow) => setContact({ videoEyebrow })} />
        </div>
        <TextField label="Header Title" value={contact.header.title} onChange={(title) => setContact({ header: { ...contact.header, title } })} />
        <TextField label="Header Subtitle" value={contact.header.subtitle} onChange={(subtitle) => setContact({ header: { ...contact.header, subtitle } })} multiline rows={2} />
        <TextField label="Video Card Title" value={contact.videoTitle} onChange={(videoTitle) => setContact({ videoTitle })} />
        <TextField label="Video Card Description" value={contact.videoDescription} onChange={(videoDescription) => setContact({ videoDescription })} multiline rows={2} />
        <VideoField label="Brand Film Video" value={contact.videoUrl} onChange={(videoUrl) => setContact({ videoUrl })} />
        <ImageField label="Video Poster Thumbnail" value={contact.videoPosterUrl} onChange={(videoPosterUrl) => setContact({ videoPosterUrl })} />
      </SectionGroup>

      <EntityListEditor
        title="Video Companion Strength/Accuracy/Speed Pillars"
        items={contact.videoPillars}
        onChange={(videoPillars) => setContact({ videoPillars })}
        createNew={() => ({ id: `vp-${Date.now()}`, tag: '04 · Pillar', text: 'New Engineering Highlight', color: '#0099ff' })}
        getTitle={(vp) => `${vp.tag} — ${vp.text}`}
        addButtonLabel="Add Pillar"
        renderItemEditor={(item, update) => (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <TextField label="Tag" value={item.tag} onChange={(tag) => update({ tag })} />
            <TextField label="Highlight Text" value={item.text} onChange={(text) => update({ text })} />
            <ColorField label="Left Border Color" value={item.color} onChange={(color) => update({ color })} />
          </div>
        )}
      />

      <SectionGroup groupId="contact-desk" title="Estimation Desk & Brochure Deck Card">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Quote Desk Eyebrow" value={contact.quoteEyebrow} onChange={(quoteEyebrow) => setContact({ quoteEyebrow })} />
          <TextField label="Quote Desk Heading" value={contact.quoteHeading} onChange={(quoteHeading) => setContact({ quoteHeading })} />
        </div>
        <TextField label="Quote Desk Subtitle" value={contact.quoteSubtitle} onChange={(quoteSubtitle) => setContact({ quoteSubtitle })} multiline rows={2} />
        <TextField label="Quote Form Submit Button Label" value={contact.quoteSubmitButton} onChange={(quoteSubmitButton) => setContact({ quoteSubmitButton })} />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
          <TextField label="Capabilities Deck Eyebrow" value={contact.deckEyebrow} onChange={(deckEyebrow) => setContact({ deckEyebrow })} />
          <TextField label="Capabilities Deck Heading" value={contact.deckHeading} onChange={(deckHeading) => setContact({ deckHeading })} />
          <TextField label="Deck Button Label" value={contact.deckButtonLabel} onChange={(deckButtonLabel) => setContact({ deckButtonLabel })} />
        </div>
        <TextField label="Capabilities Deck Description" value={contact.deckDescription} onChange={(deckDescription) => setContact({ deckDescription })} multiline rows={2} />
        <PdfFileField label="Brochure PDF Document" value={contact.brochureUrl} onChange={(brochureUrl) => setContact({ brochureUrl })} />
      </SectionGroup>

      <EntityListEditor
        groupId="contact-offices"
        title="Global Offices & Google Maps Cards (Synced to Home, Contact & Footer)"
        items={contact.offices}
        onChange={(offices) => setContact({ offices })}
        createNew={() => ({
          id: `of-${Date.now()}`,
          tag: 'Branch Office',
          title: 'New Engineering Office',
          address: 'Street Address, City, Country',
          mapUrl: 'https://maps.google.com',
          accentColor: '#0099ff',
        })}
        getTitle={(o) => o.title}
        getSubtitle={(o) => o.address}
        addButtonLabel="Add Office Location"
        renderItemEditor={(item, update) => (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <TextField label="Tag" value={item.tag ?? ''} onChange={(tag) => update({ tag })} />
              <TextField label="Office Title" value={item.title} onChange={(title) => update({ title })} />
              <ColorField label="Accent Color" value={item.accentColor} onChange={(accentColor) => update({ accentColor })} />
            </div>
            <TextField label="Full Address" value={item.address} onChange={(address) => update({ address })} multiline rows={2} />
            <TextField label="Google Maps URL" value={item.mapUrl} onChange={(mapUrl) => update({ mapUrl })} />
          </div>
        )}
      />
    </div>
  );
};
