import React from 'react'
import EditableText from '../EditableText'

const NoticeBar = ({ data, onUpdate, isViewMode = false }) => {
    return (
        <section className="notice-bar">
            <div className="container">
                <div className="marquee-landing">
                    <EditableText
                        tag="p"
                        className="marquee-text"
                        value={data.title}
                        onChange={title => onUpdate({ title })}
                        placeholder="Enter hero subtitle..."
                        isViewMode={isViewMode}
                    />
                </div>
            </div>
        </section>
    )
}

export default NoticeBar
