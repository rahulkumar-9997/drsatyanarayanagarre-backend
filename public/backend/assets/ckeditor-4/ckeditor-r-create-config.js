/*Bootstrap grid plugin - DEFINE THIS FIRST */
CKEDITOR.plugins.add("bootstrapgrid", {
    init: function (editor) {
        editor.on("instanceReady", function () {
            if (editor.document) {
                var style = editor.document.createElement("style");
                style.setAttribute("type", "text/css");
                style.setText(`
                    .bootstrap-grid-helper {
                        background: #f8f9fa !important;
                        padding: 15px !important;
                        border: 2px dashed #007bff !important;
                        text-align: center !important;
                        margin: 5px 0 !important;
                        min-height: 50px !important;
                        display: flex !important;
                        align-items: center !important;
                        justify-content: center !important;
                    }
                    .row {
                        display: flex;
                        flex-wrap: wrap;
                        margin-right: -15px;
                        margin-left: -15px;
                    }
                    .col-md-1, .col-md-2, .col-md-3, .col-md-4, .col-md-5, .col-md-6, 
                    .col-md-7, .col-md-8, .col-md-9, .col-md-10, .col-md-11, .col-md-12 {
                        position: relative;
                        width: 100%;
                        padding-right: 15px;
                        padding-left: 15px;
                    }
                    @media (min-width: 768px) {
                        .col-md-1 { flex: 0 0 8.333333%; max-width: 8.333333%; }
                        .col-md-2 { flex: 0 0 16.666667%; max-width: 16.666667%; }
                        .col-md-3 { flex: 0 0 25%; max-width: 25%; }
                        .col-md-4 { flex: 0 0 33.333333%; max-width: 33.333333%; }
                        .col-md-5 { flex: 0 0 41.666667%; max-width: 41.666667%; }
                        .col-md-6 { flex: 0 0 50%; max-width: 50%; }
                        .col-md-7 { flex: 0 0 58.333333%; max-width: 58.333333%; }
                        .col-md-8 { flex: 0 0 66.666667%; max-width: 66.666667%; }
                        .col-md-9 { flex: 0 0 75%; max-width: 75%; }
                        .col-md-10 { flex: 0 0 83.333333%; max-width: 83.333333%; }
                        .col-md-11 { flex: 0 0 91.666667%; max-width: 91.666667%; }
                        .col-md-12 { flex: 0 0 100%; max-width: 100%; }
                    }
                `);
                editor.document.getHead().append(style);
            }
        });
 
        editor.ui.addRichCombo("BootstrapGrid", {
            label: "Bootstrap Grid",
            title: "Insert Bootstrap Grid",
            toolbar: "insert",
            panel: {
                css: [CKEDITOR.skin.getPath("editor")].concat(
                    editor.config.contentsCss || [],
                ),
                multiSelect: false,
                attributes: { "aria-label": "Bootstrap Grid options" },
            },
 
            init: function () {
                this.add("2cols", "2 Columns (50/50)", "2 equal columns");
                this.add("3cols", "3 Columns (33/33/33)", "3 equal columns");
                this.add("4cols", "4 Columns (25/25/25/25)", "4 equal columns");
                this.add(
                    "main-sidebar",
                    "Main + Sidebar (8/4)",
                    "Main content with sidebar",
                );
                this.add(
                    "sidebar-main",
                    "Sidebar + Main (4/8)",
                    "Sidebar with main content",
                );
                this.add(
                    "main-sidebar-9-3",
                    "Main + Sidebar (9/3)",
                    "Main content with small sidebar",
                );
            },
 
            onClick: function (value) {
                var html = "";
 
                switch (value) {
                    case "2cols":
                        html =
                            '<div class="row"><div class="col-md-6"><div class="bootstrap-grid-helper">Column 1 (6)</div></div><div class="col-md-6"><div class="bootstrap-grid-helper">Column 2 (6)</div></div></div><p>&nbsp;</p>';
                        break;
                    case "3cols":
                        html =
                            '<div class="row"><div class="col-md-4"><div class="bootstrap-grid-helper">Column 1 (4)</div></div><div class="col-md-4"><div class="bootstrap-grid-helper">Column 2 (4)</div></div><div class="col-md-4"><div class="bootstrap-grid-helper">Column 3 (4)</div></div></div><p>&nbsp;</p>';
                        break;
                    case "4cols":
                        html =
                            '<div class="row"><div class="col-md-3"><div class="bootstrap-grid-helper">Column 1 (3)</div></div><div class="col-md-3"><div class="bootstrap-grid-helper">Column 2 (3)</div></div><div class="col-md-3"><div class="bootstrap-grid-helper">Column 3 (3)</div></div><div class="col-md-3"><div class="bootstrap-grid-helper">Column 4 (3)</div></div></div><p>&nbsp;</p>';
                        break;
                    case "main-sidebar":
                        html =
                            '<div class="row"><div class="col-md-8"><div class="bootstrap-grid-helper">Main Content (8)</div></div><div class="col-md-4"><div class="bootstrap-grid-helper">Sidebar (4)</div></div></div><p>&nbsp;</p>';
                        break;
                    case "sidebar-main":
                        html =
                            '<div class="row"><div class="col-md-4"><div class="bootstrap-grid-helper">Sidebar (4)</div></div><div class="col-md-8"><div class="bootstrap-grid-helper">Main Content (8)</div></div></div><p>&nbsp;</p>';
                        break;
                    case "main-sidebar-9-3":
                        html =
                            '<div class="row"><div class="col-md-9"><div class="bootstrap-grid-helper">Main Content (9)</div></div><div class="col-md-3"><div class="bootstrap-grid-helper">Sidebar (3)</div></div></div><p>&nbsp;</p>';
                        break;
                }
                editor.insertHtml(html);
            },
        });
    },
});

/* ============================================================
   AI ASSISTANT PLUGIN (v3)
   - Fixed-width shell (CKEditor 4 auto-sizes dialogs to content)
   - Internal scroll area + auto-scroll to result
   - Icon painted via CSS (data: URIs break CKEDITOR.getUrl)
   ============================================================ */
    CKEDITOR.plugins.add("aiassistant", {
        init: function (editor) {
            var AI_ICON =
                "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMzMzMiIHN0cm9rZS13aWR0aD0iMS44IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPgogIDxwYXRoIGQ9Ik0xMiAzbDEuNiA0LjhMMTggOWwtNC40IDEuNkwxMiAxNWwtMS42LTQuNEw2IDlsNC40LTEuMkwxMiAzeiIvPgogIDxwYXRoIGQ9Ik0xOSAxNWwwLjggMi4yTDIyIDE4bC0yLjIgMC44TDE5IDIxbC0wLjgtMi4yTDE2IDE4bDIuMi0wLjhMMTkgMTV6Ii8+Cjwvc3ZnPgo=";

            if (!CKEDITOR._ckaiStylesInjected) {
                CKEDITOR._ckaiStylesInjected = true;
                CKEDITOR.document.appendStyleText(`
    .cke_button__aiassistant_icon,
    .cke_button__aiassistant .cke_button_icon {
        background-image: url('${AI_ICON}') !important;
        background-position: center center !important;
        background-size: 16px 16px !important;
        background-repeat: no-repeat !important;
        opacity: 1 !important;
    }
    /* keep CKEditor's table layout from stretching our shell */
    .cke_dialog_ui_html:has(.ckai){width:auto !important;}

    .ckai{width:672px;max-width:88vw;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:#1f2937;}
    .ckai *{box-sizing:border-box;}
    .ckai-scroll{max-height:min(66vh,560px);overflow-y:auto;overflow-x:hidden;padding-right:4px;}
    .ckai-scroll::-webkit-scrollbar{width:8px;}
    .ckai-scroll::-webkit-scrollbar-thumb{background:#d1d5db;border-radius:4px;}
    .ckai-head{display:flex;align-items:center;gap:10px;padding-bottom:14px;border-bottom:1px solid #eef0f3;margin-bottom:16px;}
    .ckai-badge{width:34px;height:34px;border-radius:9px;background:linear-gradient(135deg,#6366f1,#0ea5e9);display:flex;align-items:center;justify-content:center;color:#fff;font-size:16px;flex:0 0 auto;}
    .ckai-title{font-size:15px;font-weight:600;line-height:1.2;}
    .ckai-sub{font-size:12px;color:#6b7280;margin-top:2px;}
    .ckai-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:#6b7280;margin:0 0 8px;}
    .ckai-actions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:16px;}
    .ckai-act{display:block;width:100%;min-width:0;border:1px solid #e5e7eb;background:#fff;border-radius:8px;padding:9px 4px;cursor:pointer;text-align:center;font-size:12px;font-weight:500;color:#374151;transition:.15s;font-family:inherit;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    .ckai-act:hover{border-color:#a5b4fc;background:#f5f7ff;}
    .ckai-act.is-active{border-color:#4f46e5;background:#eef2ff;color:#4338ca;box-shadow:inset 0 0 0 1px #4f46e5;}
    .ckai-act i{display:block;width:100%;font-style:normal;font-size:15px;line-height:1;margin-bottom:4px;text-align:center;}
    .ckai-row{display:flex;gap:10px;margin-bottom:12px;}
    .ckai-field{flex:1 1 0;min-width:0;}
    .ckai-select,.ckai-textarea{display:block;width:100%;max-width:100%;border:1px solid #e5e7eb;border-radius:8px;padding:9px 10px;font-size:13px;font-family:inherit;color:#111827;background:#fff;outline:none;}
    .ckai-textarea{min-height:88px;resize:vertical;line-height:1.55;}
    .ckai-textarea:focus,.ckai-select:focus{border-color:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,.15);}
    .ckai-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;}
    .ckai-count{font-size:11px;color:#9ca3af;}
    .ckai-btn{border:0;border-radius:8px;padding:9px 16px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;white-space:nowrap;}
    .ckai-btn-primary{background:linear-gradient(135deg,#6366f1,#4f46e5);color:#fff;}
    .ckai-btn-primary:hover{filter:brightness(1.07);}
    .ckai-btn-primary[disabled]{opacity:.55;cursor:not-allowed;filter:none;}
    .ckai-mini{border:1px solid #e5e7eb;background:#fff;border-radius:6px;padding:4px 10px;font-size:12px;font-weight:600;color:#374151;cursor:pointer;font-family:inherit;margin-left:6px;}
    .ckai-mini:hover{background:#f9fafb;}
    .ckai-mini[disabled]{opacity:.5;cursor:not-allowed;}
    .ckai-out{border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;background:#fff;}
    .ckai-out-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;background:#f9fafb;border-bottom:1px solid #eef0f3;position:sticky;top:0;z-index:2;}
    .ckai-tab{border:0;background:transparent;font-size:12px;font-weight:600;color:#6b7280;padding:5px 10px;border-radius:6px;cursor:pointer;font-family:inherit;}
    .ckai-tab.is-active{background:#eef2ff;color:#4338ca;}
    .ckai-pane{padding:14px 16px;height:210px;overflow:auto;font-size:13.5px;line-height:1.65;color:#374151;word-wrap:break-word;}
    .ckai-empty{color:#9ca3af;font-style:italic;text-align:center;padding-top:70px;}
    .ckai-pane h1,.ckai-pane h2,.ckai-pane h3,.ckai-pane h4{margin:.7em 0 .4em;line-height:1.3;color:#111827;}
    .ckai-pane h2{font-size:17px;}.ckai-pane h3{font-size:15px;}
    .ckai-pane p{margin:0 0 .8em;}
    .ckai-pane ul,.ckai-pane ol{margin:0 0 .8em 1.25em;padding:0;}
    .ckai-pane li{margin-bottom:.3em;}
    .ckai-pane img{max-width:100%;height:auto;}
    .ckai-pane blockquote{margin:0 0 .8em;padding:8px 14px;border-left:3px solid #c7d2fe;background:#f8fafc;}
    .ckai-pane table{width:100%;border-collapse:collapse;margin-bottom:.8em;}
    .ckai-pane td,.ckai-pane th{border:1px solid #e5e7eb;padding:6px 8px;}
    .ckai-code{margin:0;white-space:pre-wrap;word-break:break-word;font-family:Menlo,Consolas,monospace;font-size:12px;color:#334155;}
    .ckai-spin{display:inline-block;width:14px;height:14px;border:2px solid #e0e7ff;border-top-color:#4f46e5;border-radius:50%;animation:ckai-rot .7s linear infinite;vertical-align:-2px;margin-right:8px;}
    @keyframes ckai-rot{to{transform:rotate(360deg);}}
    .ckai-err{color:#b91c1c;background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:10px 12px;font-size:12.5px;}
                `);
            }

            editor.addCommand(
                "openAiAssistant",
                new CKEDITOR.dialogCommand("aiAssistantDialog"),
            );

            editor.ui.addButton("AiAssistant", {
                label: "AI Assistant",
                command: "openAiAssistant",
                toolbar: "insert",
            });

            CKEDITOR.dialog.add("aiAssistantDialog", function (editor) {
                var ACTIONS = [
                    //{ v: "improve",      i: "✨", t: "Improve" },
                    //{ v: "expand",       i: "➕", t: "Expand" },
                   // { v: "summarize",    i: "📝", t: "Summarize" },
                    { v: "fix_grammar",  i: "✅", t: "Grammar" },
                    { v: "generate",     i: "🪄", t: "Generate" },
                    { v: "translate_hi", i: "🌐", t: "To Hindi" },
                    { v: "translate_en", i: "🔤", t: "To English" },
                ];

                function buildUi() {
                    var cards = ACTIONS.map(function (a) {
                        return (
                            '<button type="button" class="ckai-act" data-action="' +
                            a.v + '" title="' + a.t + '"><i>' + a.i + "</i>" + a.t + "</button>"
                        );
                    }).join("");

                    return (
                        '<div class="ckai"><div class="ckai-scroll">' +
                        '<div class="ckai-head">' +
                        '<div class="ckai-badge">✦</div>' +
                        '<div><div class="ckai-title">AI Writing Assistant</div>' +
                        '<div class="ckai-sub">Generate or refine content — inserted as clean, formatted HTML.</div></div>' +
                        "</div>" +
                        '<p class="ckai-label">1. Choose an action</p>' +
                        '<div class="ckai-actions">' + cards + "</div>" +
                        '<p class="ckai-label">2. Your text or prompt</p>' +
                        '<textarea class="ckai-textarea" placeholder="Selected text auto-fills here. For Generate, describe what you want — e.g. a 600-word post on Banarasi silk sarees with headings and an FAQ." style="width: 100%; border: 1px solid gray;"></textarea>' +
                        '<div class="ckai-row" style="margin-top:10px;">' +
                        '<div class="ckai-field"><p class="ckai-label">Tone</p>' +
                        '<select class="ckai-select ckai-tone">' +
                        '<option value="default">Default</option>' +
                        '<option value="professional">Professional</option>' +
                        '<option value="friendly">Friendly / conversational</option>' +
                        '<option value="persuasive">Persuasive / sales</option>' +
                        '<option value="seo">SEO optimised</option>' +
                        "</select></div>" +
                        '<div class="ckai-field"><p class="ckai-label">Length</p>' +
                        '<select class="ckai-select ckai-length">' +
                        '<option value="auto">Auto</option>' +
                        '<option value="short">Short (~150 words)</option>' +
                        '<option value="medium">Medium (~400 words)</option>' +
                        '<option value="long">Long (~800 words)</option>' +
                        "</select></div>" +
                        "</div>" +
                        '<div class="ckai-bar">' +
                        '<span class="ckai-count">0 characters</span>' +
                        '<button type="button" class="ckai-btn ckai-btn-primary ckai-run">✨ Generate</button>' +
                        "</div>" +
                        '<div class="ckai-out">' +
                        '<div class="ckai-out-head"><div>' +
                        '<button type="button" class="ckai-tab is-active" data-pane="preview">Preview</button>' +
                        '<button type="button" class="ckai-tab" data-pane="code">HTML</button>' +
                        "</div><div>" +
                        '<button type="button" class="ckai-mini ckai-copy" disabled>Copy HTML</button>' +
                        '<button type="button" class="ckai-mini ckai-insert" disabled>Insert ↵</button>' +
                        "</div></div>" +
                        '<div class="ckai-pane ckai-preview"><div class="ckai-empty">Your generated content will appear here.</div></div>' +
                        '<div class="ckai-pane ckai-codepane" style="display:none;"><pre class="ckai-code"></pre></div>' +
                        "</div></div></div>"
                    );
                }

                return {
                    title: "AI Assistant",
                    minWidth: 700,
                    minHeight: 520,
                    resizable: CKEDITOR.DIALOG_RESIZE_NONE,
                    contents: [
                        {
                            id: "main",
                            label: "AI",
                            elements: [{ type: "html", id: "ui", html: buildUi() }],
                        },
                    ],

                    onShow: function () {
                        var dialog = this;
                        var root = dialog.getContentElement("main", "ui").getElement().$;
                        root.__ckaiDialog = dialog;
                        dialog._ckaiResult = "";

                        var q = function (s) { return root.querySelector(s); };
                        var scroller = q(".ckai-scroll");
                        var textarea = q(".ckai-textarea");
                        var preview  = q(".ckai-preview");
                        var codePane = q(".ckai-codepane");
                        var code     = q(".ckai-code");
                        var outBox   = q(".ckai-out");
                        var runBtn   = q(".ckai-run");
                        var copyBtn  = q(".ckai-copy");
                        var insBtn   = q(".ckai-insert");
                        var counter  = q(".ckai-count");

                        var selectedText = "";
                        var sel = editor.getSelection();
                        if (sel) selectedText = sel.getSelectedText() || "";

                        textarea.value = selectedText;
                        counter.textContent = textarea.value.length + " characters";
                        preview.innerHTML =
                            '<div class="ckai-empty">Your generated content will appear here.</div>';
                        code.textContent = "";
                        copyBtn.disabled = true;
                        insBtn.disabled = true;
                        runBtn.disabled = false;
                        runBtn.innerHTML = "✨ Generate";
                        scroller.scrollTop = 0;

                        root.querySelectorAll(".ckai-act").forEach(function (b, idx) {
                            b.classList.toggle("is-active", idx === (selectedText ? 0 : 4));
                        });

                        try { dialog.getButton("ok").disable(); } catch (e) {}

                        if (root.__ckaiBound) return;
                        root.__ckaiBound = true;

                        function scrollToOutput() {
                            // bring the Preview panel into view inside the dialog
                            scroller.scrollTop = outBox.offsetTop - 8;
                        }

                        function setResult(html) {
                            var dlg = root.__ckaiDialog;
                            dlg._ckaiResult = html || "";
                            preview.innerHTML =
                                html || '<div class="ckai-empty">No result returned.</div>';
                            code.textContent = html || "";
                            preview.scrollTop = 0;
                            copyBtn.disabled = !html;
                            insBtn.disabled = !html;
                            try {
                                html ? dlg.getButton("ok").enable() : dlg.getButton("ok").disable();
                            } catch (e) {}
                            scrollToOutput();
                        }

                        textarea.addEventListener("input", function () {
                            counter.textContent = textarea.value.length + " characters";
                        });

                        root.querySelectorAll(".ckai-act").forEach(function (btn) {
                            btn.addEventListener("click", function () {
                                root.querySelectorAll(".ckai-act").forEach(function (b) {
                                    b.classList.remove("is-active");
                                });
                                btn.classList.add("is-active");
                            });
                        });

                        root.querySelectorAll(".ckai-tab").forEach(function (tab) {
                            tab.addEventListener("click", function () {
                                root.querySelectorAll(".ckai-tab").forEach(function (t) {
                                    t.classList.remove("is-active");
                                });
                                tab.classList.add("is-active");
                                var isCode = tab.getAttribute("data-pane") === "code";
                                preview.style.display = isCode ? "none" : "block";
                                codePane.style.display = isCode ? "block" : "none";
                            });
                        });

                        runBtn.addEventListener("click", function () {
                            var activeBtn = root.querySelector(".ckai-act.is-active");
                            var action = activeBtn ? activeBtn.getAttribute("data-action") : "improve";
                            var text = textarea.value.trim();

                            if (!text) {
                                preview.innerHTML =
                                    '<div class="ckai-err">Please enter some text or a prompt first.</div>';
                                textarea.focus();
                                scrollToOutput();
                                return;
                            }

                            runBtn.disabled = true;
                            runBtn.innerHTML = '<span class="ckai-spin"></span>Generating…';
                            preview.innerHTML =
                                '<div class="ckai-empty"><span class="ckai-spin"></span>Talking to the AI…</div>';
                            code.textContent = "";
                            copyBtn.disabled = true;
                            insBtn.disabled = true;
                            scrollToOutput();

                            fetch(window.CKEDITOR_ROUTES.aiAssist, {
                                method: "POST",
                                credentials: "same-origin",
                                headers: {
                                    "Content-Type": "application/json",
                                    Accept: "application/json",
                                    "X-CSRF-TOKEN": window.csrfToken,
                                },
                                body: JSON.stringify({
                                    action: action,
                                    text: text,
                                    tone: q(".ckai-tone").value,
                                    length: q(".ckai-length").value,
                                    format: "html",
                                }),
                            })
                                .then(function (res) {
                                    return res.json().then(function (data) {
                                        if (!res.ok) {
                                            throw new Error(
                                                data.error || "AI request failed (" + res.status + ")",
                                            );
                                        }
                                        return data;
                                    });
                                })
                                .then(function (data) { setResult(data.result || ""); })
                                .catch(function (err) {
                                    setResult("");
                                    preview.innerHTML =
                                        '<div class="ckai-err">' +
                                        (err.message || "Something went wrong.") + "</div>";
                                })
                                .finally(function () {
                                    runBtn.disabled = false;
                                    runBtn.innerHTML = "✨ Generate";
                                });
                        });

                        copyBtn.addEventListener("click", function () {
                            var html = root.__ckaiDialog._ckaiResult || "";
                            if (!html) return;
                            if (navigator.clipboard) navigator.clipboard.writeText(html);
                            copyBtn.textContent = "Copied ✓";
                            setTimeout(function () { copyBtn.textContent = "Copy HTML"; }, 1500);
                        });

                        insBtn.addEventListener("click", function () {
                            var dlg = root.__ckaiDialog;
                            if (dlg._ckaiResult) {
                                editor.insertHtml(dlg._ckaiResult);
                                dlg.hide();
                            }
                        });
                    },

                    onOk: function () {
                        if (this._ckaiResult) editor.insertHtml(this._ckaiResult);
                    },
                };
            });
        },
    });

/* ============================================================
   CONTENT TEMPLATES PLUGIN
   Ready-made content blocks: Hero, FAQ, CTA button, Testimonial.
   ============================================================ */
CKEDITOR.plugins.add("contenttemplates", {
    init: function (editor) {
        editor.ui.addRichCombo("ContentTemplates", {
            label: "Templates",
            title: "Insert Content Template",
            toolbar: "insert",
            panel: {
                css: [CKEDITOR.skin.getPath("editor")].concat(editor.config.contentsCss || []),
                multiSelect: false,
            },
            init: function () {
                this.add("hero", "Hero Section", "Big heading + subtext + button");
                this.add("faq", "FAQ Block", "Question and answer pairs");
                this.add("cta", "Call To Action", "Highlighted CTA button block");
                this.add("testimonial", "Testimonial Quote", "Customer quote with name");
            },
            onClick: function (value) {
                var html = "";
                switch (value) {
                    case "hero":
                        html =
                            '<div style="text-align:center;padding:50px 20px;background:#f8f9fa;border-radius:8px;margin:15px 0;">' +
                            '<h1 style="margin-bottom:10px;">Your Big Heading Here</h1>' +
                            '<p style="font-size:18px;color:#555;margin-bottom:20px;">A short supporting sentence goes here.</p>' +
                            '<a href="#" style="display:inline-block;padding:12px 28px;background:#0782c1;color:#fff;border-radius:5px;text-decoration:none;">Call to Action</a>' +
                            "</div><p>&nbsp;</p>";
                        break;
                    case "faq":
                        html =
                            '<div style="margin:15px 0;">' +
                            '<h3 style="margin-bottom:5px;">Question goes here?</h3>' +
                            "<p>Answer text goes here. Replace with your content.</p>" +
                            '<h3 style="margin:15px 0 5px;">Another question?</h3>' +
                            "<p>Another answer goes here.</p>" +
                            "</div><p>&nbsp;</p>";
                        break;
                    case "cta":
                        html =
                            '<div style="text-align:center;padding:25px;background:#0782c1;border-radius:8px;margin:15px 0;">' +
                            '<p style="color:#fff;font-size:18px;margin-bottom:15px;">Ready to get started?</p>' +
                            '<a href="#" style="display:inline-block;padding:12px 30px;background:#fff;color:#0782c1;border-radius:5px;text-decoration:none;font-weight:bold;">Contact Us</a>' +
                            "</div><p>&nbsp;</p>";
                        break;
                    case "testimonial":
                        html =
                            '<blockquote style="border-left:4px solid #0782c1;padding:15px 20px;background:#f8f9fa;margin:15px 0;">' +
                            '<p style="font-style:italic;margin-bottom:10px;">"This is a placeholder testimonial quote. Replace with real customer feedback."</p>' +
                            '<p style="font-weight:bold;margin:0;">— Customer Name, Company</p>' +
                            "</blockquote><p>&nbsp;</p>";
                        break;
                }
                editor.insertHtml(html);
            },
        });
    },
});

/* ============================================================
   CUSTOM WORD/CHARACTER COUNT PLUGIN
   Built from scratch (no external plugin.js needed), avoids the
   404 caused by the official "wordcount" plugin not being present
   in a Basic/Standard CKEditor 4 build.
   ============================================================ */
CKEDITOR.plugins.add("customwordcount", {
    init: function (editor) {
        editor.on("instanceReady", function () {
            var counterBar = document.createElement("div");
            counterBar.className = "cke-custom-wordcount";
            counterBar.style.cssText =
                "padding:6px 12px;font-size:12px;color:#666;border:1px solid #d1d1d1;" +
                "border-top:none;background:#fafafa;text-align:right;";
            counterBar.textContent = "Words: 0  |  Characters: 0";
            editor.container.$.parentNode.insertBefore(
                counterBar,
                editor.container.$.nextSibling,
            );

            function updateCount() {
                var text = editor.document
                    ? editor.document.getBody().getText()
                    : "";
                var trimmed = text.trim();
                var wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
                var charCount = text.length;
                counterBar.textContent =
                    "Words: " + wordCount + "  |  Characters: " + charCount;
            }

            editor.on("change", updateCount);
            editor.on("key", function () {
                setTimeout(updateCount, 50);
            });
            updateCount();
        });
    },
});

/**
 * Formats/pretty-prints an HTML string with indentation,
 * similar to how CKEditor 5's Source editing plugin shows it.
 * Used to make the CKEditor 4 "Source" view readable.
 */
function formatHtml(html) {
    var formatted = "";
    var indent = "";
    var tab = "    ";
    var voidTags = /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)\b/i;
    html
        .replace(/></g, ">\n<")
        .split("\n")
        .forEach(function (line) {
            line = line.trim();
            if (!line) return;
            if (/^<\/\w/.test(line)) {
                indent = indent.substring(tab.length);
                formatted += indent + line + "\n";
                return;
            }
            formatted += indent + line + "\n";
            var isSelfClosing = /\/>\s*$/.test(line);
            var isVoid = voidTags.test(line.replace(/^</, ""));
            var isComment = /^<!--/.test(line);
            var isOpeningTag = /^<[a-zA-Z]/.test(line) && !isSelfClosing && !isVoid && !isComment;
            var closesOnSameLine = new RegExp("</" + (line.match(/^<([a-zA-Z0-9-]+)/) || [])[1] + ">\\s*$").test(line);
            if (isOpeningTag && !closesOnSameLine) {
                indent += tab;
            }
        });

    return formatted.trim();
}

/**
 * Shared config so both the initial page-load editors and any
 * dynamically-added paragraph editors behave identically.
 */
function getCkeditorConfig() {
    return {
        removePlugins: "exportpdf",
        allowedContent: true,
        extraAllowedContent: "*(*);*{*}",
        extraPlugins:
            "uploadimage, sourcearea, justify, div, bootstrapgrid, aiassistant, contenttemplates, customwordcount",

        filebrowserUploadUrl:
            window.CKEDITOR_ROUTES.upload + "?_token=" + window.csrfToken,
        filebrowserImageUploadUrl:
            window.CKEDITOR_ROUTES.upload + "?_token=" + window.csrfToken,
        imageUploadUrl:
            window.CKEDITOR_ROUTES.upload + "?_token=" + window.csrfToken,
        filebrowserUploadMethod: "form",
        baseHref: window.location.origin + "/",
        contentsCss: [
            CKEDITOR.basePath + "contents.css",
            "https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css",
        ],
        resize_enabled: false,
        image_previewText: " ",
        removeDialogTabs: "image:advanced",
        on: {
            instanceReady: function () {
                var editor = this;

                editor.dataProcessor.htmlFilter.addRules({
                    elements: {
                        img: function (element) {
                            if (element.attributes.style) {
                                delete element.attributes.style;
                            }
                            if (element.attributes.width) {
                                delete element.attributes.width;
                            }
                            if (element.attributes.height) {
                                delete element.attributes.height;
                            }
                            return element;
                        },
                    },
                });

                editor.on("change", function () {
                    var data = this.getData();
                    if (
                        data.indexOf('style="') !== -1 ||
                        data.indexOf('width="') !== -1
                    ) {
                        var cleanData = data
                            .replace(
                                /<img([^>]*?)style=["'][^"']*["']([^>]*?)>/gi,
                                function (match, before, after) {
                                    return "<img" + before + after + ">";
                                },
                            )
                            .replace(/width=["'][^"']*["']/gi, "")
                            .replace(/height=["'][^"']*["']/gi, "");
                        if (cleanData !== data) {
                            this.setData(cleanData);
                        }
                    }
                });

                editor.on("mode", function () {
                    if (editor.mode === "source") {
                        var textarea = editor.textarea ? editor.textarea.$ : null;
                        if (!textarea) {
                            var found = editor.container.findOne("textarea");
                            textarea = found ? found.$ : null;
                        }
                        if (textarea) {
                            textarea.value = formatHtml(textarea.value);
                        }
                    }
                });
            },
        },
    };
}

/**
 * Initialize a single textarea element as a CKEditor instance.
 * Safe to call multiple times - skips elements already replaced.
 */
function initCkeditorElement(el) {
    if (!el) return;
    if (!el.id) {
        el.id = "ckeditor-" + Math.random().toString(36).slice(2, 10);
    }
    if (CKEDITOR.instances[el.id]) {
        return;
    }
    CKEDITOR.replace(el, getCkeditorConfig());
}

/**
 * Initialize every .ckeditorUpdate4 textarea within a given container
 * (defaults to the whole document). Call this again after inserting new
 * markup - e.g. a newly-added blog paragraph row - to bring its textarea
 * to life as a CKEditor instance.
 */
window.initCkeditors = function (container) {
    var scope = container || document;
    scope.querySelectorAll(".ckeditorUpdate4").forEach(function (el) {
        initCkeditorElement(el);
    });
};

/**
 * Destroy a CKEditor instance bound to a given textarea element before
 * removing that element from the DOM (e.g. "Remove Paragraph"). Skipping
 * this leaves an orphaned instance in CKEDITOR.instances.
 */
window.destroyCkeditor = function (el) {
    if (!el || !el.id) return;
    var instance = CKEDITOR.instances[el.id];
    if (instance) {
        instance.destroy(false);
    }
};

window.initCkeditors();

CKEDITOR.on("dialogDefinition", function (ev) {
    var dialogName = ev.data.name;
    var dialogDefinition = ev.data.definition;
    if (dialogName === "image") {
        dialogDefinition.width = 900;
        dialogDefinition.height = 600;
        dialogDefinition.resizable = CKEDITOR.DIALOG_RESIZE_BOTH;
        dialogDefinition.addContents({
            id: "gallery",
            label: "📷 Image Gallery",
            elements: [
                {
                    type: "html",
                    id: "imageGallery",
                    html: `
                        <div style="padding: 10px;">
                            <div id="simple-image-gallery" style="min-height: 450px;">
                                <div style="text-align:center; padding:20px;">
                                    <div class="gallery-loader">Loading images...</div>
                                </div>
                            </div>
                        </div>
                    `,
                },
            ],
        });
        var infoTab = dialogDefinition.getContents("info");
        if (infoTab) {
            var txtUrlField = infoTab.get("txtUrl");
            if (txtUrlField) {
                txtUrlField.style = "width: 100%;";
            }
            var previewField = infoTab.get("htmlPreview");
            if (previewField) {
                previewField.style = "min-height: 150px;";
            }
        }

        var originalOnShow = dialogDefinition.onShow;
        dialogDefinition.onShow = function () {
            if (originalOnShow) {
                originalOnShow.apply(this, arguments);
            }
            setTimeout(function () {
                loadSimpleGallery(true);
            }, 100);
        };
    }
    if (
        dialogName === "link" ||
        dialogName === "table" ||
        dialogName === "flash"
    ) {
        dialogDefinition.width = 800;
        dialogDefinition.height = 500;
        dialogDefinition.resizable = CKEDITOR.DIALOG_RESIZE_BOTH;
    }
});

let currentPage = 1;
let loadingImages = false;
let hasMoreImages = true;
function loadSimpleGallery(reset = false) {
    var container = document.getElementById("simple-image-gallery");
    if (!container) {
        console.log("Container not found");
        return;
    }
    if (loadingImages) return;
    loadingImages = true;

    if (reset) {
        currentPage = 1;
        hasMoreImages = true;
        container.innerHTML = `
            <div id="gallery-scroll-container"
                style="
                    max-height:450px;
                    overflow-y:auto;
                    padding:10px;
                    border:1px solid #ddd;
                    border-radius:10px;
                    background:#fafafa;
                ">
                <div id="gallery-grid"
                    style="
                        display:grid;
                        grid-template-columns:repeat(auto-fill, minmax(110px, 1fr));
                        gap:15px;
                    ">
                    <div style="grid-column:1/-1; text-align:center; padding:20px;">
                        Loading images...
                    </div>
                </div>
                <div id="gallery-loader"
                    style="
                        text-align:center;
                        padding:15px;
                        display:none;
                        color:#666;
                        font-size:14px;
                    ">
                    Loading more images...
                </div>
            </div>
        `;
    }

    const galleryGrid = document.getElementById("gallery-grid");
    const loader = document.getElementById("gallery-loader");

    if (!galleryGrid) {
        loadingImages = false;
        return;
    }

    if (loader) {
        loader.style.display = "block";
    }
    var apiUrl = window.CKEDITOR_ROUTES.imagelist + "?page=" + currentPage;
    console.log("Fetching images from:", apiUrl);

    fetch(apiUrl)
        .then((response) => {
            if (!response.ok) {
                throw new Error(
                    "HTTP " + response.status + " - " + response.statusText,
                );
            }
            return response.json();
        })
        .then((data) => {
            loadingImages = false;
            if (loader) {
                loader.style.display = "none";
            }

            hasMoreImages = data.hasMore || false;

            if (!data.images || data.images.length === 0) {
                if (currentPage === 1) {
                    galleryGrid.innerHTML = `
                        <div style="
                            grid-column:1/-1;
                            text-align:center;
                            padding:30px;
                            color:#666;
                        ">
                            No images found. Upload some images to get started.
                        </div>
                    `;
                }
                return;
            }
            if (currentPage === 1 && reset) {
                galleryGrid.innerHTML = "";
            }

            data.images.forEach((image) => {
                galleryGrid.innerHTML += `
                    <div 
                        class="gallery-image-item"
                        style="
                            position:relative;
                            border-radius:10px;
                            overflow:hidden;
                            background:#fff;
                            border:1px solid #e5e5e5;
                            box-shadow:0 2px 8px rgba(0,0,0,0.08);
                            transition:0.3s;
                        "
                    >
                        <img 
                            src="${image.url}" 
                            loading="lazy"
                            onclick="setImageUrl('${image.url}')"
                            style="
                                width:100%;
                                height:100px;
                                object-fit:cover;
                                cursor:pointer;
                                display:block;
                            "
                            title="${escapeHtml(image.name)}"
                            alt="${escapeHtml(image.name)}"
                        >
                        <button
                            type="button"
                            onclick="deleteGalleryImage('${escapeHtml(image.name)}', this)"
                            style="
                                position:absolute;
                                top:6px;
                                right:6px;
                                width:26px;
                                height:26px;
                                border:none;
                                border-radius:50%;
                                background:#dc3545;
                                color:#fff;
                                cursor:pointer;
                                font-size:16px;
                                font-weight:bold;
                                box-shadow:0 2px 5px rgba(0,0,0,0.25);
                                line-height:1;
                            "
                            title="Delete image"
                        >
                            ×
                        </button>
                    </div>
                `;
            });

            currentPage++;
            initGalleryScroll();
        })
        .catch((error) => {
            console.error("Gallery error:", error);
            loadingImages = false;
            if (loader) {
                loader.style.display = "none";
            }
            if (galleryGrid && currentPage === 1 && reset) {
                galleryGrid.innerHTML = `
                    <div style="
                        grid-column:1/-1;
                        text-align:center;
                        padding:20px;
                        color:red;
                    ">
                        Error loading images: ${error.message}<br>
                        Please check if the image list endpoint is configured correctly.
                    </div>
                `;
            }
        });
}

function initGalleryScroll() {
    const scrollContainer = document.getElementById("gallery-scroll-container");
    if (!scrollContainer) return;
    scrollContainer.onscroll = null;

    scrollContainer.onscroll = function () {
        if (
            scrollContainer.scrollTop + scrollContainer.clientHeight >=
            scrollContainer.scrollHeight - 100
        ) {
            if (hasMoreImages && !loadingImages) {
                loadSimpleGallery();
            }
        }
    };
}

function setImageUrl(url) {
    var dialog = CKEDITOR.dialog.getCurrent();
    if (dialog) {
        dialog.setValueOf("info", "txtUrl", url);
        dialog.selectPage("info");
    }
}

function deleteGalleryImage(imageName, button) {
    if (!confirm("Delete this image?")) {
        return;
    }

    var csrfToken =
        document
            .querySelector('meta[name="csrf-token"]')
            ?.getAttribute("content") || window.csrfToken;

    fetch(window.CKEDITOR_ROUTES.delete, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "X-CSRF-TOKEN": csrfToken,
            Accept: "application/json",
        },
        body: JSON.stringify({
            image: imageName,
        }),
    })
        .then((response) => {
            return response.json().then((data) => {
                if (!response.ok) {
                    throw new Error(data.error || "Delete failed");
                }
                return data;
            });
        })
        .then((result) => {
            const imageItem = button.closest(".gallery-image-item");
            if (imageItem) {
                imageItem.remove();
            }
            console.log(result.message || "Image deleted successfully");
        })
        .catch((error) => {
            console.error(error);
            alert(error.message || "Delete failed");
        });
}

function escapeHtml(str) {
    if (!str) return "";
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}