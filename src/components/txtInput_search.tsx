import { SearchIcon} from '@/assets';
import {CustomTextInput} from '@/screens/Authentication/components/custom_txtInput';

export const TxtInputSearch = () => {
  return (
    <CustomTextInput
      iconLeft={<SearchIcon size={25}/>}
      placeholder="Tìm kiếm..."
      moreStyles={{marginBottom: 10, paddingVertical: 0}}
    />
  );
};
