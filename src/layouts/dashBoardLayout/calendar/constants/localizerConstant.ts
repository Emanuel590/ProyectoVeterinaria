import { momentLocalizer, DateLocalizer } from 'react-big-calendar';
import moment from 'moment';

export const localizerConst: DateLocalizer = momentLocalizer(moment);