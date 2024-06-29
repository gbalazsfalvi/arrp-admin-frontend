import { BasePagingService } from '../../common/datasource-template/paging/base-paging.service';

import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { BasePageableRequest, BasePageableResponse } from '../../common/datasource-template/paging/page';
import { CommunityControllerService, PageCommunityResponse, PageCommunitySearch, PageData } from '../../openapi';
import { Community, toCommunities } from './community.model';


export class CommunityControllerWrapperService extends BasePagingService<Community, PageCommunitySearch> {

  constructor(
    private controller: CommunityControllerService,
  ) {
    super();
    controller.configuration.basePath = environment.apiBaseUrl;
  }

  getPageableData(query: BasePageableRequest<PageCommunitySearch>): Observable<BasePageableResponse<Community>> {
    return this.controller.pageCommunity({
      page: query.page as PageData,
      search: query.params
    }).pipe(
      map((response: PageCommunityResponse) => {
        return {
          data: !response.data || response.data.length === 0 ? [] : toCommunities(response.data),
          totalCount: response.totalCount
        };
      })
    );
  }


}
