import { useRef, useState } from 'preact/hooks';
import { cleanHtmlString } from '../lib/html-clean';
import { t as tr } from '../lib/i18n';
import { updateLocal, type Template } from '../lib/storage';
import { BUILTIN_VARS, exportTemplates, extractVariables, parseTemplateImport } from '../lib/templates';
import { errorText, useLocal } from '../shared/components';
import { useText } from '../shared/i18n';
import { RichEditor, type EditorHandle } from '../shared/editor';

const showVars = (vars: readonly string[]) => vars.map((v) => `{{${v}}}`).join(', ');

function TemplateForm({ initial, onDone }: { initial: Template; onDone: () => void }) {
  const accounts = useLocal('accounts') ?? [];
  const [name, setName] = useState(initial.name);
  const [subject, setSubject] = useState(initial.subject);
  const [accountId, setAccountId] = useState(initial.accountId ?? '');
  const editor = useRef<EditorHandle | null>(null);
  const [vars, setVars] = useState<string[]>(extractVariables(initial.subject, initial.body));

  const refreshVars = () => setVars(extractVariables(subject, editor.current?.getHtml() ?? ''));

  const save = async () => {
    if (!name.trim()) return alert(tr('templates.needName'));
    const t: Template = { id: initial.id, name: name.trim(), subject, body: editor.current?.getHtml() ?? '', accountId: accountId || undefined };
    await updateLocal('templates', (list) => (list.some((x) => x.id === t.id) ? list.map((x) => (x.id === t.id ? t : x)) : [...list, t]));
    onDone();
  };

  return (
    <div class="card col template-form">
      <div class="field">
        <span>{tr('templates.name')}</span>
        <input value={name} onInput={(e) => setName(e.currentTarget.value)} placeholder={tr('templates.namePlaceholder')} />
      </div>
      <div class="field">
        <span>{tr('templates.subject')}</span>
        <input
          value={subject}
          onInput={(e) => {
            setSubject(e.currentTarget.value);
          }}
          onBlur={refreshVars}
          placeholder={tr('templates.subjectPlaceholder')}
        />
      </div>
      <div class="field">
        <span>{tr('templates.account')}</span>
        <select value={accountId} onChange={(e) => setAccountId(e.currentTarget.value)}>
          <option value="">{tr('templates.noAccount')}</option>
          {accounts.map((a) => (
            <option key={a.id} value={a.id}>
              {a.email}
            </option>
          ))}
        </select>
      </div>
      <div class="template-editor">
        <RichEditor handle={editor} onChange={refreshVars} initialHtml={initial.body} />
      </div>
      <p class="muted small">{tr('templates.varsInfo', { vars: showVars(BUILTIN_VARS) })}</p>
      {vars.length > 0 && <p class="small">{tr('templates.varsUsed', { vars: showVars(vars) })}</p>}
      <div class="row">
        <button class="primary" onClick={() => void save()}>
          {tr('templates.save')}
        </button>
        <button onClick={onDone}>{tr('common.cancel')}</button>
      </div>
    </div>
  );
}

export function TemplatesSection() {
  const templates = useLocal('templates');
  const accounts = useLocal('accounts') ?? [];
  const [editing, setEditing] = useState<Template | null>(null);
  const [message, setMessage] = useText();
  const fileInput = useRef<HTMLInputElement>(null);

  const doExport = () => {
    const blob = new Blob([exportTemplates(templates ?? [])], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mail-pulse-templates-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  };

  const doImport = async (file: File) => {
    setMessage('');
    try {
      const list = parseTemplateImport(
        await file.text(),
        accounts.map((a) => a.id),
        cleanHtmlString,
        () => crypto.randomUUID(),
      );
      await updateLocal('templates', (cur) => [...cur, ...list]);
      setMessage(() => tr('templates.imported', { n: list.length }));
    } catch (e) {
      setMessage(() => tr('templates.importFailed', { error: errorText(e) }));
    }
  };

  if (!templates) return null;
  return (
    <section class="col">
      <h2>{tr('settings.templates')}</h2>
      {message && <div class="banner">{message}</div>}
      {editing ? (
        <TemplateForm key={editing.id} initial={editing} onDone={() => setEditing(null)} />
      ) : (
        <>
          {templates.length === 0 && <p class="muted">{tr('templates.none')}</p>}
          {templates.map((t) => (
            <div class="card row" key={t.id}>
              <div class="grow">
                <strong>{t.name}</strong>
                <div class="muted small ellipsis">{t.subject || tr('common.noSubject')}</div>
                {t.accountId && <div class="muted small">{tr('templates.default', { email: accounts.find((a) => a.id === t.accountId)?.email ?? '' })}</div>}
              </div>
              <button onClick={() => setEditing(t)}>{tr('templates.edit')}</button>
              <button
                class="danger"
                onClick={() => {
                  if (confirm(tr('templates.confirmDelete', { name: t.name }))) void updateLocal('templates', (l) => l.filter((x) => x.id !== t.id));
                }}
              >
                {tr('common.delete')}
              </button>
            </div>
          ))}
          <div class="row">
            <button class="primary" onClick={() => setEditing({ id: crypto.randomUUID(), name: '', subject: '', body: '' })}>
              {tr('templates.new')}
            </button>
            <span class="spacer" />
            <button onClick={() => fileInput.current?.click()}>{tr('templates.import')}</button>
            <button onClick={doExport} disabled={!templates.length}>
              {tr('templates.export')}
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="application/json,.json"
              class="hidden"
              onChange={(e) => {
                const f = e.currentTarget.files?.[0];
                if (f) void doImport(f);
                e.currentTarget.value = '';
              }}
            />
          </div>
        </>
      )}
    </section>
  );
}
