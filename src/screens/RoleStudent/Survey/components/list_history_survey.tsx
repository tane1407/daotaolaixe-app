import {FlatList} from 'react-native';
import SurveyCard from './item_survey_card';
import {Empty} from '@/components/empty';
import { SpaceHorizontal } from '@/shared/constants/Another';

type SurveyItem = {
  id: number;
  teacher?: string;
  statusReview: boolean;
  listReview?: string[];
  date?: string;
};

const mockSurveysHistory: SurveyItem[] = [
  {
    id: 3,
    teacher: 'Thầy Hoàng Văn Trường',
    statusReview: false,
    date: '16:00 - 17/04/2025',
    listReview: [
      'Tác phong nền nếp của giáo viên',
      'Chất lượng giảng dạy của giáo viên',
      'Nội dung khác đã đánh giá',
    ],
  },
  {
    id: 4,
    teacher: 'Thầy Nguyễn Quốc Việt',
    statusReview: true,
    date: '09:00 - 10/05/2025',
    listReview: [
      'Tác phong nền nếp của giáo viên',
      'Chất lượng giảng dạy của giáo viên đã được đánh giá',
    ],
  },
];

export const ListHistorySurvey = () => {
  return (
    <FlatList
      data={mockSurveysHistory}
      renderItem={({item}) => (
        <SurveyCard
          teacher={item.teacher}
          isReviewDone={item.statusReview}
          listReview={item.listReview}
          date={item.date}
        />
      )}
      keyExtractor={item => item.id.toString()}
      contentContainerStyle={{padding: SpaceHorizontal}}
      ListEmptyComponent={<Empty title="Chưa có lịch sử đánh giá" />}
    />
  );
};
