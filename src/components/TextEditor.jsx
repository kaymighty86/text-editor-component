import { useEffect, useRef, useImperativeHandle } from 'react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';



export default function TextEditor({ref, id="", deltaContent = undefined, placeholder="", onTextChange, }){
    const quillRef = useRef();
    const toolbarID = "toolbar";
    const editorID = "editor";

    useEffect(()=>{
        if(!quillRef.current){ //ensure react's strict mode execution doesn't create duplicate instance of quill
            const options = {
                placeholder,
                theme: "snow",
                modules: {
                    // toolbar: [//this is another method of creating the toolbar if i don't want to create my own custom toolbar container
                    //     [{ header: ["1", "2", false] }],
                    //     ['bold', 'italic', 'underline', 'strike', { 'align': [] }],
                    //     [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                    //     [{ 'script': 'sub'}, { 'script': 'super' }],
                    //     ['link', 'image']
                    // ]
                    toolbar: `#${toolbarID}`
                }
            };

            quillRef.current = new Quill(`#${editorID}`, options)

            if(deltaContent != undefined){ //if a predefined delta content was provided, load it into the editor
                quillRef.current.setContents(deltaContent)
            }

            //input change event handler
            quillRef.current.on('text-change', (delta, oldDelta, source) => {//delta: Delta, oldContents: Delta, source: 'api' for api initiated change or 'user' for user initiated change
                if(onTextChange){//?if there is a function subscribed to this
                    onTextChange(quillRef.current.getContents())//quill.getContents() outputs the delta (JSON) format of the richtext
                }
                // console.log(quillRef.current.getSemanticHTML()) //outputs the html format of the richtext
            });
        }
    }, [deltaContent, placeholder, onTextChange]);

    useImperativeHandle(ref, ()=>{
        return {
            getValue: ()=>{
                return quillRef.current.getContents();
            },
            getHTML: ()=>{
                return quillRef.current.getSemanticHTML();
            }
        }
    }, []);

    return (
        <div className='text_editor'>
            <div id={`${toolbarID}`}>
                {/*Add text-type dropdown*/}
                <span className='ql-formats'>
                    <select title="style" className="ql-header" defaultValue="">
                        <option value="1">Title</option>
                        <option value="2">Subtitle</option>
                        <option></option>
                    </select>
                </span>
                <span className='ql-formats'>
                    <button title="Bold" className="ql-bold"></button>{/*Add a bold button*/}
                    <button title="Italic" className="ql-italic"></button>
                    <button title="Underline" className="ql-underline"></button>
                    <button title="Strikethrough" className="ql-strike"></button>
                    <select title="Text Align" className="ql-align" defaultValue="">
                        <option></option>
                        <option value="right"></option>
                        <option value="center"></option>
                    </select>
                </span>
                <span className='ql-formats'>
                    <button title="Number List" className="ql-list" value="ordered"></button>
                    <button title="Bullet List" className="ql-list" value="bullet"></button>
                </span>
                <span className='ql-formats'>
                    <button title="Subscript" className="ql-script" value="sub"></button>
                    <button title="Superscript" className="ql-script" value="super"></button>
                </span>
                <span className='ql-formats'>
                    <button title="Insert Hyperlink" className="ql-link"></button>
                    <button title="Insert Image" className="ql-image"></button>
                </span>
            </div>
            <div id={`${editorID}`}>
            </div>
        </div>
    );
}