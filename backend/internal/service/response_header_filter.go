package service

import (
	"github.com/Wei-Shaw/sub2api_uienhance/internal/config"
	"github.com/Wei-Shaw/sub2api_uienhance/internal/util/responseheaders"
)

func compileResponseHeaderFilter(cfg *config.Config) *responseheaders.CompiledHeaderFilter {
	if cfg == nil {
		return nil
	}
	return responseheaders.CompileHeaderFilter(cfg.Security.ResponseHeaders)
}
