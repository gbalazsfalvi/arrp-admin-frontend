import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { BasePageableAkitaService } from '../../common/datasource-template/akita/akita.service';
import { } from '../../common/remove-diacrictis';
import { CommunityControllerService, CreateCommunityRequest, PageCommunitySearch } from '../../openapi';
import { LoaderService } from '../loader.service';
import { CommunityControllerWrapperService } from './community-controller-wrapper.service';
import { Community } from './community.model';
import { CommunityQuery } from './community.query';
import { CommunityState, CommunityStore } from './community.store';



@Injectable({ providedIn: 'root' })
export class CommunityService extends BasePageableAkitaService<Community, CommunityState, PageCommunitySearch> {

  constructor(
    protected store: CommunityStore,
    protected query: CommunityQuery,
    private controller: CommunityControllerService,
    loaderService: LoaderService
  ) {
    super(query, store, new CommunityControllerWrapperService(controller), loaderService);
    controller.configuration.basePath = `${environment.apiBaseUrl}`;
  }

  getAll(): Community[] {
    return this.query.getAll();
  }

  getById(userId: string): Community {
    return this.query.getEntity(userId);
  }

  delete(identifier: string) {
    return this.controller.deleteCommunity({ identifier }).pipe();
  }

  create(request: CreateCommunityRequest) {
    return this.controller.createCommunity(request).pipe();
  }

}
