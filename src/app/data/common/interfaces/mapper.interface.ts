export interface Mapper<TResponse, TModel> {
  fromJson: (response: TResponse) => TModel
}
