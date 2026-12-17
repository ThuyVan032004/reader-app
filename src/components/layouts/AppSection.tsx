import { SectionList, SectionListData, SectionListRenderItem } from 'react-native';

export interface AppSectionProps<TItem, TSection> {
  sections: SectionListData<TItem, TSection>[];
  renderItem: SectionListRenderItem<TItem, TSection>;
  renderSectionHeader?: (info: { section: SectionListData<TItem, TSection> }) => React.ReactElement | null;
  renderSectionFooter?: (info: { section: SectionListData<TItem, TSection> }) => React.ReactElement | null;
  keyExtractor?: (item: TItem, index: number) => string;
  stickySectionHeadersEnabled?: boolean;
  ItemSeparatorComponent?: React.ComponentType<any> | React.ReactElement;
  ListEmptyComponent?: React.ComponentType<any> | React.ReactElement;
  onEndReached?: (info: { distanceFromEnd: number }) => void;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function AppSection<TItem, TSection>(props: AppSectionProps<TItem, TSection>) {
  return <SectionList<TItem, TSection> {...props} />;
}
