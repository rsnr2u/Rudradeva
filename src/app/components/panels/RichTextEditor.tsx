import { useMemo } from 'react';
import ReactQuill from 'react-quill';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  helpText?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  height?: string;
}

export function RichTextEditor({
  value,
  onChange,
  label,
  helpText,
  required = false,
  error,
  placeholder = 'Write your content here...',
  height = '300px'
}: RichTextEditorProps) {
  
  const modules = useMemo(() => ({
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      [{ 'font': [] }],
      [{ 'size': ['small', false, 'large', 'huge'] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'script': 'sub' }, { 'script': 'super' }],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      [{ 'indent': '-1' }, { 'indent': '+1' }],
      [{ 'align': [] }],
      ['blockquote', 'code-block'],
      ['link', 'image', 'video'],
      ['clean']
    ],
    clipboard: {
      matchVisual: false
    }
  }), []);

  const formats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike',
    'color', 'background',
    'script',
    'list', 'bullet', 'indent',
    'align',
    'blockquote', 'code-block',
    'link', 'image', 'video'
  ];

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className={`rich-text-editor-wrapper ${error ? 'border-red-500' : 'border-gray-300'}`}>
        <ReactQuill
          theme="snow"
          value={value}
          onChange={onChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
          style={{ height }}
        />
      </div>

      {helpText && !error && (
        <p className="text-xs text-gray-500 mt-1">{helpText}</p>
      )}

      {error && (
        <p className="text-sm text-red-500 mt-1">{error}</p>
      )}

      <style>{`
        .rich-text-editor-wrapper {
          border: 1px solid;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 60px;
        }

        .rich-text-editor-wrapper .quill {
          background: white;
        }

        .rich-text-editor-wrapper .ql-toolbar {
          background: #f9fafb;
          border: none;
          border-bottom: 1px solid #e5e7eb;
        }

        .rich-text-editor-wrapper .ql-container {
          border: none;
          font-family: inherit;
          font-size: 14px;
        }

        .rich-text-editor-wrapper .ql-editor {
          min-height: ${height};
          max-height: 600px;
          overflow-y: auto;
        }

        .rich-text-editor-wrapper .ql-editor.ql-blank::before {
          color: #9ca3af;
          font-style: normal;
        }

        .rich-text-editor-wrapper .ql-snow .ql-stroke {
          stroke: #4b5563;
        }

        .rich-text-editor-wrapper .ql-snow .ql-fill {
          fill: #4b5563;
        }

        .rich-text-editor-wrapper .ql-snow .ql-picker-label {
          color: #4b5563;
        }

        .rich-text-editor-wrapper .ql-toolbar.ql-snow .ql-picker.ql-expanded .ql-picker-label {
          border-color: #1F5E3B;
        }

        .rich-text-editor-wrapper .ql-toolbar.ql-snow .ql-picker-options {
          border-color: #e5e7eb;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
        }

        .rich-text-editor-wrapper .ql-snow.ql-toolbar button:hover,
        .rich-text-editor-wrapper .ql-snow .ql-toolbar button:hover,
        .rich-text-editor-wrapper .ql-snow.ql-toolbar button.ql-active,
        .rich-text-editor-wrapper .ql-snow .ql-toolbar button.ql-active {
          color: #1F5E3B;
        }

        .rich-text-editor-wrapper .ql-snow.ql-toolbar button:hover .ql-stroke,
        .rich-text-editor-wrapper .ql-snow .ql-toolbar button:hover .ql-stroke,
        .rich-text-editor-wrapper .ql-snow.ql-toolbar button.ql-active .ql-stroke,
        .rich-text-editor-wrapper .ql-snow .ql-toolbar button.ql-active .ql-stroke {
          stroke: #1F5E3B;
        }

        .rich-text-editor-wrapper .ql-snow.ql-toolbar button:hover .ql-fill,
        .rich-text-editor-wrapper .ql-snow .ql-toolbar button:hover .ql-fill,
        .rich-text-editor-wrapper .ql-snow.ql-toolbar button.ql-active .ql-fill,
        .rich-text-editor-wrapper .ql-snow .ql-toolbar button.ql-active .ql-fill {
          fill: #1F5E3B;
        }

        .rich-text-editor-wrapper .ql-editor a {
          color: #1F5E3B;
          text-decoration: underline;
        }

        .rich-text-editor-wrapper .ql-editor img {
          max-width: 100%;
          height: auto;
        }
      `}</style>
    </div>
  );
}