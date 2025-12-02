import { Calendar, DateLocalizer } from 'react-big-calendar'
import type { CalendarType } from './types/calendarType'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import '../../../global/styles/react-big-calendar.css'

type Props = {
    eventos: CalendarType[],
    localizer: DateLocalizer
}


function CalendarLayout({ eventos, localizer } : Props) {
    return (
        <div className="h-[500px] max-h-[600px] overflow-hidden rounded-xl border border-gray-200 shadow-sm bg-white">
            <Calendar
                localizer={localizer}
                events={eventos}
                startAccessor="start"
                endAccessor="end"
                style={{ height: '100%', padding: '1rem' }}
                views={['month', 'week', 'day', 'agenda']}
                popup
            />
        </div>
    )
}

export default CalendarLayout
