import SvgWrapper from '@/components/svg_wrapper';

export const imgs = {
  splash: require('./img/splash.png'),
  logoApp: require('./img/logo_app.png'),
  bgrHeader: require('./img/bgr_header.png'),
};

const wrapSvg = (Component: React.ComponentType<any>) => (props: any) =>
  <SvgWrapper component={Component} {...props} />;

import TabNotification from "./svg/tab_notification.svg";
import TabHomeScheduleTime from "./svg/tab_home_schedule_time.svg";
import TabHomeScheduleRoom from "./svg/tab_home_schedule_room.svg";
import TabHomeQAMem from "./svg/tab_home_qa_mem.svg";
import TabHomeQADate from "./svg/tab_home_qa_date.svg";
import TabHomeQandA from "./svg/tab_home_qanda.svg";
import TabHomeAvatar from "./svg/tab_home_avatar.svg";
import TabHomeAbsence from "./svg/tab_home_absence.svg";
import TabHomeSurvey from "./svg/tab_home_survey.svg";
import TabHomeMap from "./svg/tab_home_map.svg";
import TabHome from './svg/tab_home.svg';
import TabAcademicProgress from './svg/tab_academic_progress.svg';
import TabAcademicSchedule from './svg/tab_academic_schedule.svg';
import TabAccount from './svg/tab_account.svg';
import TabHomeActive from './svg/tab_home_active.svg';
import TabAcademicProgressActive from './svg/tab_academic_progress_active.svg';
import TabAcademicScheduleActive from './svg/tab_academic_schedule_active.svg';
import TabAccountActive from './svg/tab_account_active.svg';
import Back from './svg/back.svg';
import Password from './svg/password.svg';
import Eye from './svg/eye.svg';
import EyeOff from './svg/eye_off.svg';
import TabStatistics from './svg/tab_statistics.svg';
import TabStatisticsActive from './svg/tab_statistics_active.svg';
import TabQAndA from './svg/tab_question_and_answer.svg';
import TabQAndAActive from './svg/tab_question_and_answer_active.svg';
import TabSurvey from './svg/tab_survey.svg';
import TabSurveyActive from './svg/tab_survey_active.svg';
import NoImage from './svg/no_image.svg';
import DocumentTexClockFilled from './svg/document_text_clock_filled.svg';
import CheckmarkCircleFilledCompleted from './svg/checkmark_circle_filled_completed.svg';
import CheckmarkCircleFilledPending from './svg/checkmark_circle_filled_pending.svg';
import PersonFilled from './svg/person_filled.svg';
import Calendar from "./svg/calendar.svg";
import Dot from "./svg/dot.svg";
import ArrowRight from "./svg/arrow_right_filled.svg";
import PersonChat from "./svg/person_chat.svg";
import AddQuestion from './svg/add_question.svg';
import Notification from "./svg/bell.svg"
import Success from "./svg/success.svg"
import Search from './svg/search.svg';
import People from './svg/people.svg';

export const TabHomeIcon = wrapSvg(TabHome);
export const TabAcademicProgressIcon = wrapSvg(TabAcademicProgress);
export const TabAcademicScheduleIcon = wrapSvg(TabAcademicSchedule);
export const TabAccountIcon = wrapSvg(TabAccount);
export const TabHomeActiveIcon = wrapSvg(TabHomeActive);
export const TabAcademicProgressActiveIcon = wrapSvg(TabAcademicProgressActive);
export const TabAcademicScheduleActiveIcon = wrapSvg(TabAcademicScheduleActive);
export const TabAccountActiveIcon = wrapSvg(TabAccountActive);
export const BackIcon = wrapSvg(Back);
export const PasswordIcon = wrapSvg(Password);
export const EyeIcon = wrapSvg(Eye);
export const EyeOffIcon = wrapSvg(EyeOff);
export const TabStatisticsIcon = wrapSvg(TabStatistics);
export const TabStatisticsActiveIcon = wrapSvg(TabStatisticsActive);
export const TabQAndAIcon = wrapSvg(TabQAndA);
export const TabQAndAActiveIcon = wrapSvg(TabQAndAActive);
export const TabSurveyIcon = wrapSvg(TabSurvey);
export const TabSurveyActiveIcon = wrapSvg(TabSurveyActive);
export const TabHomeQandAIcon = wrapSvg(TabHomeQandA);
export const TabHomeAbsenceIcon = wrapSvg(TabHomeAbsence);
export const TabHomeSurveyIcon = wrapSvg(TabHomeSurvey);
export const TabHomeMapIcon = wrapSvg(TabHomeMap);
export const TabHomeAvatarIcon = wrapSvg(TabHomeAvatar);
export const TabHomeScheduleTimeIcon = wrapSvg(TabHomeScheduleTime);
export const TabHomeScheduleRoomIcon = wrapSvg(TabHomeScheduleRoom);
export const TabHomeQAMemIcon = wrapSvg(TabHomeQAMem);
export const TabHomeQADateIcon = wrapSvg(TabHomeQADate);
export const TabnotificationIcon = wrapSvg(TabNotification);
export const NotificationIcon = wrapSvg(Notification);
export const NoImageIcon = wrapSvg(NoImage);
export const DocumentTexClockFilledIcon = wrapSvg(DocumentTexClockFilled);
export const SuccessIcon = wrapSvg(Success);
export const CheckmarkCircleFilledCompletedIcon = wrapSvg(
  CheckmarkCircleFilledCompleted,
);
export const CheckmarkCircleFilledPendingIcon = wrapSvg(
  CheckmarkCircleFilledPending,
);
export const PersonFilledIcon = wrapSvg(PersonFilled);
export const CalendarIcon = wrapSvg(Calendar);
export const DotIcon = wrapSvg(Dot);
export const ArrowRightIcon = wrapSvg(ArrowRight);
export const PersonChatIcon = wrapSvg(PersonChat);
export const AddQuestionIcon = wrapSvg(AddQuestion);
export const SearchIcon = wrapSvg(Search);
export const PeopleIcon = wrapSvg(People);

